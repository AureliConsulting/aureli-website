import { randomUUID, createHash, createHmac } from "node:crypto";
import { channels, forms, permission, version } from "../shared/offer.mjs";
const hash = (value) => createHash("sha256").update(value).digest("hex");
const codeOK = (v) => typeof v === "string" && /^[a-f0-9]{64}$/.test(v);
const clean = (x) => (typeof x === "string" ? x.trim() : "");
function site(value, linkedin = false) {
  try {
    const url = new URL(value);
    return (
      ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password &&
      url.hostname.includes(".") &&
      (!linkedin ||
        (/^(www\.)?linkedin\.com$/i.test(url.hostname) &&
          /^\/in\/[^/]+/.test(url.pathname)))
    );
  } catch {
    return false;
  }
}
export function validate(body) {
  const { kind, receipt } = body || {};
  if (
    !Object.hasOwn(forms, kind) ||
    typeof kind !== "string" ||
    !codeOK(receipt)
  )
    return { errors: { form: "Refresh this page and try again." } };
  const errors = {},
    data = {},
    keys = [...forms[kind]];
  let permissions = null;
  if (kind === "demo") {
    const selected = Array.isArray(body.channels) ? body.channels : [];
    if (
      !selected.length ||
      selected.length > 7 ||
      !selected.every(
        (v) => typeof v === "string" && Object.hasOwn(channels, v),
      ) ||
      new Set(selected).size !== selected.length ||
      body.version !== version
    )
      errors.channels =
        "Choose at least one way to reach you. Refresh if these options have changed.";
    if (selected.includes("video")) {
      keys.push("delivery");
      if (!["email", "linkedin"].includes(body.delivery))
        errors.delivery = "Choose email or LinkedIn for the video.";
    }
    if (
      selected.includes("linkedin") ||
      (selected.includes("video") && body.delivery === "linkedin")
    )
      keys.push("linkedin");
    if (selected.includes("phone")) keys.push("phone");
    permissions = {
      selected,
      version,
      wording: permission,
      labels: selected
        .filter((v) => typeof v === "string" && Object.hasOwn(channels, v))
        .map((v) => channels[v]),
      physicalReviewRequired: true,
      foodConfirmationRequired: true,
    };
  }
  for (const key of keys) {
    const value = clean(body[key]);
    if (
      kind === "list" &&
      key === "exclusions" &&
      !value &&
      (body[key] === undefined || typeof body[key] === "string")
    )
      continue;
    if (!value || value.length > 1000 || value.includes("\0"))
      errors[key] = "Enter a value up to 1,000 characters.";
    else data[key] = value;
  }
  if (
    keys.includes("email") &&
    (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "") ||
      data.email.length > 254)
  )
    errors.email = "Enter a valid business email.";
  for (const k of ["website", "linkedin"])
    if (keys.includes(k) && !site(data[k], k === "linkedin"))
      errors[k] =
        k === "website"
          ? "Include a full website address starting with https://."
          : "Use a LinkedIn profile address such as https://www.linkedin.com/in/your-name.";
  if (
    keys.includes("phone") &&
    (!/^\+?[\d ()-]+$/.test(data.phone || "") ||
      !/^\d{7,15}$/.test((data.phone || "").replace(/\D/g, "")))
  )
    errors.phone = "Enter a phone number with 7 to 15 digits.";
  if (kind === "withdraw" && !codeOK(data.code))
    errors.code = "Paste the 64-character code from your confirmation.";
  return { kind, errors, data, permissions };
}
export async function submit(db, body, address, secret) {
  if (!secret) throw Error("Missing rate limit key");
  if (body?.middleName)
    return [400, { error: "Please leave the extra field blank." }];
  const { kind, data, errors, permissions } = validate(body);
  if (!kind) return [400, { errors }];
  const key = createHmac("sha256", secret)
    .update(address + "|" + Math.floor(Date.now() / 3600000))
    .digest("hex");
  return db.transaction(async (q) => {
    await q("DELETE FROM intake_limits WHERE expires < now()");
    const [limit] = await q(
      "INSERT INTO intake_limits VALUES ($1,1,now()+interval '1 hour') ON CONFLICT (key) DO UPDATE SET hits=intake_limits.hits+1 RETURNING hits",
      [key],
    );
    if (limit.hits > 30)
      return [
        429,
        {
          error:
            "Too many attempts. Please try again in an hour or contact us.",
        },
      ];
    if (Object.keys(errors).length) return [422, { errors }];
    let row;
    if (kind === "withdraw") {
      [row] = await q(
        "UPDATE requests SET withdrawn_at=now() WHERE kind='demo' AND receipt=$1 AND withdrawn_at IS NULL RETURNING id",
        [hash(data.code)],
      );
    } else {
      const digest = hash(body.receipt);
      [row] = await q(
        "INSERT INTO requests(id,kind,payload,permission,receipt) VALUES ($1,$2,$3::jsonb,$4::jsonb,$5) ON CONFLICT (receipt) DO NOTHING RETURNING id",
        [
          randomUUID(),
          kind,
          JSON.stringify(data),
          permissions ? JSON.stringify(permissions) : null,
          digest,
        ],
      );
      if (!row) {
        const match = await q(
          "SELECT 1 FROM requests WHERE receipt=$1 AND kind=$2 AND payload=$3::jsonb AND permission IS NOT DISTINCT FROM $4::jsonb",
          [
            digest,
            kind,
            JSON.stringify(data),
            permissions ? JSON.stringify(permissions) : null,
          ],
        );
        if (!match.length)
          return [
            409,
            {
              error:
                "This request was already used. Refresh to start a new one.",
            },
          ];
      }
    }
    if (row)
      await q(
        "INSERT INTO notifications(id,request_id,event) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING",
        [randomUUID(), row.id, kind === "withdraw" ? "withdrawn" : "received"],
      );
    return [200, { ok: true }];
  });
}
export async function drain(db, send) {
  const batch =
    await db.query(`UPDATE notifications SET attempts=attempts+1, available_at=now()+interval '5 minutes'
 WHERE id IN (SELECT id FROM notifications WHERE delivered_at IS NULL AND attempts<10 AND available_at<=now()
 ORDER BY available_at LIMIT 5 FOR UPDATE SKIP LOCKED) RETURNING id,request_id,event,attempts`);
  for (const row of batch) {
    try {
      const [current] = await db.query(
        "SELECT kind,withdrawn_at FROM requests WHERE id=$1",
        [row.request_id],
      );
      if (current && !(current.withdrawn_at && row.event === "received"))
        await send({
          id: row.id,
          request: row.request_id,
          event: row.event,
          kind: current.kind,
        });
      await db.query(
        "UPDATE notifications SET delivered_at=now() WHERE id=$1",
        [row.id],
      );
    } catch {
      await db.query(
        "UPDATE notifications SET available_at=now()+$1::int * interval '1 minute' WHERE id=$2",
        [Math.min(2 ** row.attempts, 240), row.id],
      );
    }
  }
  return batch.length;
}
