import { channels, forms, permission, version } from "./offer.mjs";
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
