const stackItems = [
  "Apollo",
  "Instantly",
  "Clay",
  "n8n",
  "HubSpot",
  "Airtable",
  "Smartlead",
  "LinkedIn",
  "Twilio",
  "Cal.com",
];

export function TrustStrip() {
  const repeatedItems = [...stackItems, ...stackItems, ...stackItems];

  return (
    <section className="trust-strip" aria-label="Outbound stack">
      <div className="trust-strip__label">Built around the modern GTM stack</div>
      <div className="trust-logo-marquee">
        <div className="trust-logo-track">
          {repeatedItems.map((tool, index) => (
            <span
              className="trust-stack-pill"
              key={`${tool}-${index}`}
              aria-hidden={index >= stackItems.length}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
