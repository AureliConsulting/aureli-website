const stackItems = [
  { name: "Apollo", className: "trust-logo--apollo" },
  { name: "Instantly", className: "trust-logo--instantly" },
  { name: "Clay", className: "trust-logo--clay" },
  { name: "n8n", className: "trust-logo--n8n" },
  { name: "HubSpot", className: "trust-logo--hubspot" },
  { name: "Airtable", className: "trust-logo--airtable" },
  { name: "Smartlead", className: "trust-logo--smartlead" },
  { name: "LinkedIn", className: "trust-logo--linkedin" },
  { name: "Twilio", className: "trust-logo--twilio" },
  { name: "Cal.com", className: "trust-logo--cal" },
];

function PlaceholderLogoMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="7" r="3" />
      <circle cx="12" cy="17" r="3" />
      <path d="M9.4 8.4 11 14" />
      <path d="M14.6 8.4 13 14" />
      <path d="M10 17h4" />
    </svg>
  );
}

export function TrustStrip() {
  const repeatedItems = [...stackItems, ...stackItems, ...stackItems];

  return (
    <section className="trust-strip" aria-label="Outbound stack">
      <div className="trust-strip__label">Built around the modern GTM stack</div>
      <div className="trust-logo-marquee">
        <div className="trust-logo-track">
          {repeatedItems.map((tool, index) => (
            <span
              className="trust-logo-shell"
              key={`${tool.name}-${index}`}
              role={index < stackItems.length ? "img" : undefined}
              aria-label={index < stackItems.length ? tool.name : undefined}
              aria-hidden={index >= stackItems.length}
            >
              <span className={`trust-logo-mark ${tool.className}`}>
                <PlaceholderLogoMark />
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
