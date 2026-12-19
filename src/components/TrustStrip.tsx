const stackRows = [
  {
    label: "Sales & GTM",
    tools: [
      { name: "Salesforce", logo: "salesforce.svg" },
      { name: "HubSpot", logo: "hubspot.svg" },
      { name: "LinkedIn Sales Navigator", logo: "sales-navigator.png" },
      { name: "Apollo.io", logo: "apollo.png" },
      { name: "Clay", logo: "clay.png" },
      { name: "Pipedrive", logo: "pipedrive.png" },
      { name: "Attio", logo: "attio.png" },
      { name: "GoHighLevel", logo: "gohighlevel.png" },
      { name: "Outreach", logo: "outreach.png" },
      { name: "Salesloft", logo: "salesloft.png" },
      { name: "Calendly", logo: "calendly.png" },
      { name: "Google Workspace", logo: "google-workspace.png" },
    ],
  },
  {
    label: "Data & Outreach",
    tools: [
      { name: "Instantly", logo: "instantly.png" },
      { name: "Smartlead", logo: "smartlead.png" },
      { name: "HeyReach", logo: "heyreach.png" },
      { name: "MillionVerifier", logo: "millionverifier.png" },
      { name: "Icypeas", logo: "icypeas.png" },
      { name: "Hunter.io", logo: "hunter.png" },
      { name: "ZoomInfo", logo: "zoominfo.png" },
      { name: "Cognism", logo: "cognism.jpg" },
      { name: "Lemlist", logo: "lemlist.png" },
      { name: "Snov.io", logo: "snov.png" },
      { name: "Scribeless", logo: "scribeless.png" },
      { name: "Vayne", logo: "vayne.png" },
    ],
  },
  {
    label: "AI & Engineering",
    tools: [
      { name: "OpenAI", logo: "openai.png" },
      { name: "Anthropic", logo: "anthropic.png" },
      { name: "n8n", logo: "n8n.svg" },
      { name: "Make", logo: "make.png" },
      { name: "Zapier", logo: "zapier.png" },
      { name: "Exa", logo: "exa.png" },
      { name: "Firecrawl", logo: "firecrawl.svg" },
      { name: "DeepSeek", logo: "deepseek.png" },
      { name: "PostgreSQL", logo: "postgresql.svg" },
      { name: "Supabase", logo: "supabase.svg" },
      { name: "Docker", logo: "docker.svg" },
      { name: "Python", logo: "python.svg" },
    ],
  },
];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Outbound stack">
      <div className="trust-strip__label">Built around the modern GTM stack</div>
      {stackRows.map(({ label, tools }) => (
        <div className="trust-logo-marquee" role="group" aria-label={label} key={label}>
          <div className="trust-logo-track">
            {[0, 1, 2].map((copy) => (
              <div className="trust-logo-set" aria-hidden={copy > 0} key={copy}>
                {tools.map(({ name, logo }) => (
                  <span className="trust-logo-shell" title={name} key={name}>
                    <img
                      className="trust-logo-mark"
                      src={`/images/stack/${logo}`}
                      alt={name}
                      width="38"
                      height="38"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
