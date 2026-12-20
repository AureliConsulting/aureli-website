import "./style.css";
import "./blog.css";
import { actions, meetingCosts } from "../../shared/offer.mjs";
import { validate } from "../../shared/intake.mjs";
const get = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const all = (s: string) => document.querySelectorAll<HTMLElement>(s);
const toggle = get(".toggle"),
  links = get("#links");
function menu(open: boolean) {
  toggle.setAttribute("aria-expanded", String(open));
  links.classList.toggle("open", open);
  toggle.textContent = open ? "Close" : "Menu";
}
toggle.onclick = () => menu(!links.classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest(".toggle")) menu(false);
});
document.addEventListener("focusin", (e) => {
  if (!(e.target as Element).closest("#links,.toggle")) menu(false);
});
all("[data-path]").forEach(
  (button) =>
    (button.onclick = () => {
      all("[data-path]").forEach((tab) =>
        tab.setAttribute("aria-pressed", String(tab === button)),
      );
      all("[data-steps]").forEach(
        (group) => (group.hidden = group.dataset.steps !== button.dataset.path),
      );
    }),
);
const strip = get(".tools");
if (strip) {
  const pause = get<HTMLButtonElement>("#pause"),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    paused = motion.matches;
  const sync = () => {
    strip.classList.toggle(
      "moving",
      visible && !document.hidden && !paused && !motion.matches,
    );
    strip.classList.toggle("static", paused || motion.matches);
    pause.hidden = motion.matches;
    pause.textContent = paused ? "Resume logos" : "Pause logos";
  };
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(strip);
  document.addEventListener("visibilitychange", sync);
  motion.onchange = () => {
    paused = motion.matches;
    sync();
  };
  pause.onclick = () => {
    paused = !paused;
    sync();
  };
  sync();
}
type EventName =
  | "page_view"
  | "cta_select"
  | "video_start"
  | "video_quartile"
  | "video_complete"
  | "form_start"
  | "request_saved"
  | "calendar_open"
  | "booking_verified";
const control = get<HTMLDialogElement>("#privacy");
const usage = get<HTMLInputElement>("#usage"),
  media = get<HTMLInputElement>("#media");
const gpc =
  (navigator as Navigator & { globalPrivacyControl?: boolean })
    .globalPrivacyControl === true;
const consentKey = "aureli.optional.1";
let allow = { usage: false, media: false };
try {
  const saved = JSON.parse(localStorage.getItem(consentKey) || "null");
  if (saved && !gpc)
    allow = { usage: saved.usage === true, media: saved.media === true };
} catch {
  /* Storage is optional. */
}
const seen = new Set<string>();
function event(name: EventName, label = "", once = false) {
  const type = name.startsWith("video_") ? "media" : "usage";
  if (gpc || !allow[type] || seen.has(name + label)) return;
  if (once) seen.add(name + label);
  document.dispatchEvent(
    new CustomEvent("aureli:test", {
      detail: { name, label, page: document.body.dataset.page },
    }),
  );
}
event("page_view", "", true);
get("#preferences").onclick = () => {
  usage.checked = allow.usage;
  media.checked = allow.media;
  get("#gpc").hidden = !gpc;
  usage.disabled =
    media.disabled =
    get<HTMLButtonElement>("[value=accept]").disabled =
      gpc;
  control.showModal();
};
get(".close").onclick = () => control.close();
control.querySelectorAll<HTMLButtonElement>("button[value]").forEach(
  (b) =>
    (b.onclick = () => {
      const accepted = (box: HTMLInputElement) =>
        !gpc && (b.value === "accept" || (b.value === "custom" && box.checked));
      allow = { usage: accepted(usage), media: accepted(media) };
      try {
        localStorage.setItem(consentKey, JSON.stringify(allow));
      } catch {
        /* In-memory settings still apply. */
      }
      control.close();
      event("page_view", "", true);
    }),
);
document.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    if (a.hasAttribute("data-calendar")) event("calendar_open");
    for (const [id, [path]] of Object.entries(actions))
      if (a.getAttribute("href") === path) event("cta_select", id);
  }),
);
document.querySelectorAll("video").forEach((video, i) => {
  video.onplay = () => event("video_start", String(i), true);
  video.ontimeupdate = () => {
    if (video.seeking || !video.duration) return;
    for (const q of [25, 50, 75])
      if (video.currentTime >= (video.duration * q) / 100)
        event("video_quartile", i + "-" + q, true);
  };
  video.onended = () => event("video_complete", String(i), true);
});
const attended = get<HTMLSelectElement>("#attended");
if (attended) {
  const updateInvoice = () => {
    const bill = meetingCosts(Number(attended.value));
    get("#fee-label").textContent = bill.label;
    get("#fee-amount").textContent = bill.variable;
    get("#subtotal").textContent = bill.total;
  };
  attended.onchange = updateInvoice;
  updateInvoice();
}
const form = get<HTMLFormElement>("#intake");
if (form) {
  const kind = form.dataset.kind!,
    status = get("#status"),
    submit = get<HTMLButtonElement>("button[type=submit]");
  const receipt = Array.from(crypto.getRandomValues(new Uint8Array(32)), (v) =>
    v.toString(16).padStart(2, "0"),
  ).join("");
  async function reference(code: string) {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(code),
    );
    return Array.from(new Uint8Array(digest), (v) =>
      v.toString(16).padStart(2, "0"),
    ).join("");
  }
  function showErrors(errors: object) {
    const messages = [];
    for (const [name, message] of Object.entries(errors)) {
      if (typeof message !== "string") continue;
      const label = document.getElementById("error-" + name);
      const field = form.elements.namedItem(name);
      if (
        label &&
        (field instanceof HTMLElement || field instanceof RadioNodeList)
      ) {
        label.textContent = message;
        const input = field instanceof RadioNodeList ? field[0] : field;
        if (input instanceof HTMLElement)
          input.setAttribute("aria-invalid", "true");
      } else messages.push(message);
    }
    status.textContent =
      messages.join(" ") || "Check the highlighted fields and try again.";
    (get("[aria-invalid=true]") || status).focus();
  }
  function options() {
    if (kind !== "demo") return;
    const values = new FormData(form),
      selected = values.getAll("channels");
    const show = (name: string, on: boolean) => {
      const field = get<HTMLInputElement | HTMLSelectElement>("#" + name);
      field.disabled = !on;
      field.parentElement!.hidden = !on;
      if (!on) field.value = "";
    };
    show("delivery", selected.includes("video"));
    show(
      "linkedin",
      selected.includes("linkedin") ||
        (selected.includes("video") && values.get("delivery") === "linkedin"),
    );
    show("phone", selected.includes("phone"));
  }
  options();
  form.onchange = options;
  form.oninput = () => event("form_start", kind, true);
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    all(".error").forEach((el) => (el.textContent = ""));
    all("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    const validation = validate({
      ...Object.fromEntries(data),
      channels: data.getAll("channels"),
      kind,
      version: form.dataset.version,
      receipt,
    });
    if (Object.keys(validation.errors).length) {
      showErrors(validation.errors);
      return;
    }
    submit.disabled = true;
    status.textContent = "Sending your request…";
    form.setAttribute("aria-busy", "true");
    try {
      const payload = new FormData();
      const fields = validation.data as Record<string, string>;
      for (const [name, value] of Object.entries(fields)) {
        if (name !== "code") payload.set(name, value);
      }
      payload.set("kind", kind);
      payload.set("request_reference", await reference(receipt));
      payload.set("_gotcha", String(data.get("_gotcha") || ""));
      if (validation.permissions) {
        payload.set("channels", validation.permissions.labels.join(", "));
        payload.set("permission", validation.permissions.wording);
        payload.set("permission_version", validation.permissions.version);
        payload.set(
          "withdrawal_reference",
          String(payload.get("request_reference")),
        );
      }
      if (kind === "withdraw") {
        payload.set("withdrawal_reference", await reference(fields.code));
      }
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        if (response.status === 429) {
          status.textContent =
            "Too many requests. Wait a moment and try again.";
          status.focus();
        } else if (Array.isArray(result.errors) && result.errors.length) {
          showErrors(
            Object.fromEntries(
              result.errors.map(
                (error: { field?: string; message: string }, index: number) => [
                  error.field || `form-${index}`,
                  error.message,
                ],
              ),
            ),
          );
        } else {
          status.textContent =
            typeof result.error === "string"
              ? result.error
              : "Request unavailable. Try again or contact us.";
          status.focus();
        }
        return;
      }
      event("request_saved", kind, true);
      get("#inputs").hidden = true;
      status.textContent =
        kind === "withdraw"
          ? "Withdrawal request received. We’ll match your code to our records and process your request."
          : kind === "audit"
            ? "Request saved. Your audit is pending confirmation. No time has been booked."
            : kind === "list"
              ? "Request saved for human review. We won’t contact the prospects."
              : "Your demonstration request is saved. Keep this private withdrawal code.";
      if (kind === "demo") {
        const code = document.createElement("code");
        code.textContent = receipt;
        const link = document.createElement("a");
        link.href = "/withdraw";
        link.textContent = "Withdraw permission";
        const copy = document.createElement("button");
        copy.type = "button";
        copy.className = "btn soft";
        copy.textContent = "Copy code";
        const feedback = document.createElement("span");
        feedback.setAttribute("role", "status");
        copy.onclick = async () => {
          try {
            await navigator.clipboard.writeText(receipt);
            feedback.textContent = "Code copied.";
          } catch {
            const range = document.createRange();
            range.selectNodeContents(code);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
            feedback.textContent =
              "Copy the selected code using your device’s copy command.";
          }
        };
        status.append(code, copy, feedback, link);
      }
      status.focus();
    } catch {
      status.textContent =
        "We couldn’t confirm your request. Try again or contact us.";
      status.focus();
    } finally {
      submit.disabled = false;
      form.removeAttribute("aria-busy");
    }
  };
  submit.disabled = false;
}
