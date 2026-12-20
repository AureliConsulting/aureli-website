import {
  channels,
  forms,
  fields,
  permission,
  version,
  email,
} from "../../shared/offer.mjs";
const notices = {
  audit:
    "We use your contact details and sales information to review your request and arrange an audit.",
  demo: "We use your business details to prepare your demo and record your contact choices.",
  list: "We use your contact details and targeting criteria to research and deliver your list.",
  withdraw:
    "We use your code to identify your demo and process your request to withdraw permission.",
};
export function Form({ kind }: { kind: keyof typeof forms }) {
  const field = (name: string, conditional = false) => {
    const label = fields[name as keyof typeof fields];
    const area = ["target", "offer", "exclusions", "process", "goals"].includes(
      name,
    );
    const input =
      (
        {
          email: "email",
          phone: "tel",
          linkedin: "url",
          website: "url",
        } as Record<string, string>
      )[name] || "text";
    const props = {
      id: name,
      name,
      required: name !== "exclusions",
      disabled: conditional,
      "aria-describedby": "error-" + name,
    };
    return (
      <div key={name} className="field" hidden={conditional} data-field={name}>
        <label htmlFor={name}>{label}</label>
        {area ? (
          <textarea {...props} rows={3} maxLength={1000} />
        ) : name === "delivery" ? (
          <select {...props}>
            <option value="">Select a method</option>
            <option value="email">Email</option>
            <option value="linkedin">LinkedIn</option>
          </select>
        ) : (
          <input
            {...props}
            type={input}
            placeholder={input === "url" ? "https://…" : undefined}
            autoComplete={
              (
                {
                  name: "name",
                  company: "organization",
                  email: "email",
                  phone: "tel",
                } as Record<string, string>
              )[name] || "off"
            }
            maxLength={1000}
          />
        )}
        <span className="error" id={"error-" + name} />
      </div>
    );
  };
  return (
    <form
      id="intake"
      data-kind={kind}
      data-version={version}
      className="panel"
      action="https://formspree.io/f/xzegjbol"
      method="post"
      noValidate
    >
      <div id="status" role="status" tabIndex={-1}></div>
      <div id="inputs">
        <p className="small">
          {notices[kind]}{" "}
          <a href="/privacy#collection">Privacy notice at collection</a>
        </p>
        {kind !== "withdraw" && (
          <p>
            {kind === "list"
              ? "All fields except exclusions are required."
              : "All visible text fields are required."}
          </p>
        )}
        <input
          type="text"
          hidden
          name="_gotcha"
          autoComplete="off"
          tabIndex={-1}
        />
        {forms[kind].map((n) => field(n))}
        {kind === "withdraw" && (
          <p>
            Lost your code? Email <a href={"mailto:" + email}>{email}</a> from
            the address you used for the demo.
          </p>
        )}
        {kind === "demo" && (
          <>
            <fieldset aria-describedby="error-channels">
              <legend>Where can we surprise you?</legend>
              <p>{permission}</p>
              {Object.entries(channels).map(([code, label]) => (
                <label key={code}>
                  <input name="channels" type="checkbox" value={code} />
                  {label}
                </label>
              ))}
              <span id="error-channels" className="error" />
            </fieldset>
            {["delivery", "linkedin", "phone"].map((n) => field(n, true))}
            <p className="small">
              Choose at least one option. We may use a selection of these
              channels. For physical options we’ll ask for business mailing
              details later using your business email. Gifts are discretionary.
              A person reviews applications before spending, and food requires
              both human approval and your confirmation before shipment.{" "}
              <a href="/withdraw">Withdraw permission</a> whenever you like.
            </p>
          </>
        )}
        <button className="btn" type="submit" disabled>
          {
            {
              demo: "Request my demo",
              audit: "Request a free audit",
              list: "Request my 100 prospects",
              withdraw: "Withdraw permission",
            }[kind]
          }
        </button>
      </div>
      <noscript>
        Please enable JavaScript to submit securely, or contact {email}.
      </noscript>
    </form>
  );
}
