export const site = "https://aureliconsulting.com";
export const email = "ali@aureliconsulting.com";
export const calendar = "https://cal.com/ali-sulaiman-b2yeyp/30min";
export const actions = {
  demo: ["/test-aureli", "Test Aureli"],
  list: ["/free-prospect-list", "100 Free Prospects"],
  audit: ["/book", "Work With Us"],
};
export const guarantee =
  "For eligible businesses with an established offer, we guarantee 10 qualified sales calls booked within 90 days of your first live campaign. We assess eligibility individually for both managed outbound plans. If we fall short, we keep running your campaign and waive our management fees until we reach 10. You still cover applicable software, infrastructure, labor, operating costs and any earned meeting fees.";
export const noShow =
  "A qualified no-show or cancellation counts toward the guarantee. You pay a meeting fee only if the buyer attends.";
export const qualificationRules =
  "A qualified booking matches the agreed customer profile, involves a relevant decision-maker, shows genuine interest and has a scheduled time. An unqualified booking counts toward neither. A reschedule counts once.";
export const qualified = noShow + " " + qualificationRules;
export const example =
  "On performance pricing, 10 qualifying bookings with two no-shows and eight attended calls meet the target and earn eight meeting fees.";
export const optional =
  "Depending on scope, we can waive management fees until your system generates its first booked meeting.";
export const rights =
  "Aureli retains its managed outbound infrastructure. Your agreement specifies access to data, exports, software accounts, workflows and IP, what gets handed over and who hosts, maintains or pays for each item after the engagement.";
const upfront = 3000;
const minimumFee = 250;
const maximumFee = 750;
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = (n) => dollars.format(n);
export function meetingCosts(attended) {
  const fees = (base) =>
    attended === 0
      ? money(base)
      : money(base + minimumFee * attended) +
        "–" +
        money(base + maximumFee * attended);
  return {
    upfront: money(upfront),
    label:
      attended + (attended === 1 ? " attended meeting" : " attended meetings"),
    variable: fees(0),
    total: fees(upfront),
  };
}
export const projectRange = "$3,500–$7,000";
export const plans = [
  {
    title: "Performance managed outbound",
    price: "From " + money(upfront / 3) + "/month",
    extra: `Pay the first three months upfront, from ${money(upfront)}. Add ${money(minimumFee)}–${money(maximumFee)} per qualified, attended meeting. Software, labor, infrastructure and operating costs are extra.`,
    scope:
      "We find prospects, contact them and check each reply against your criteria.",
    ownership:
      "Aureli owns and maintains the managed infrastructure. Confirm support and pass-through costs in your quote.",
    eligibility: "Individual assessment for the managed guarantee.",
  },
  {
    title: "Fixed-price managed outbound",
    price: "Custom quote",
    extra:
      "The price depends on how many people we contact, how much research each takes and which channels we use. The quote lists upfront and monthly payments, inclusions and extra costs. There’s no automatic meeting fee.",
    scope:
      "We agree on lead volume, research depth and channels, then run the program.",
    ownership:
      "Aureli retains the managed infrastructure. Maintenance and support inclusions follow the proposal.",
    eligibility: "Individual assessment for the managed guarantee.",
  },
  {
    title: "GTM engineering",
    price: "Typically " + projectRange,
    extra:
      "Your quote sets the payment schedule for the initial build. We price maintenance separately. Larger builds, independent deployments and buying the IP rights require a custom quote.",
    scope: "We build and test a system your team can run.",
    ownership:
      "Hosting, ownership, account access, handover and operations depend on your agreement.",
    eligibility:
      "Outside the 10-call guarantee. An optional first-meeting arrangement may apply.",
  },
  {
    title: "Collaborative implementation",
    price: "From $500",
    extra:
      "We agree on the payment schedule, support and maintenance before you start. Third-party software costs extra.",
    scope: "Your team does the build. We guide the work and test it with you.",
    ownership:
      "We agree where the work lives, what you can reuse and who maintains it.",
    eligibility: "Outside the 10-call guarantee.",
  },
];
export const facts = {
  vega: "17 sales meetings in 90 days",
  vegaExcerpt:
    "…a system in place that could consistently reach potential clients without even having to manage the entire outreach process myself.",
  vegaQuote:
    "What I really appreciated was having a system in place that could consistently reach potential clients without even having to manage the entire outreach process myself.",
  media: "Seven qualified meetings in 30 days",
  moe: "Working with Ali was great from the beginning he walked me through everything and built it out, as well as offered suggestions to improve things, highly recommend!",
  removed:
    "RemovedFast helps businesses manage their online reputation. We used poor reviews to find local businesses that might need help, verified their contact details and built a four-step cold email sequence.",
};
export const channels = {
  email: "Email",
  linkedin: "LinkedIn",
  mail: "Handwritten mail",
  video: "Personalized video",
  phone: "Phone",
  gifts: "Physical gifts",
  cake: "Cake",
};
export const permission =
  "I give Aureli Consulting permission to contact me for this demonstration only through the options I select. I can withdraw at any time.";
export const version = "demo-2026-12-19-v1";
export const fields = {
  name: "Your name",
  email: "Business email",
  company: "Company",
  website: "Company website",
  offer: "What do you sell?",
  target: "Target market",
  region: "Geography",
  roles: "Buyer roles",
  exclusions: "Who should we exclude? (optional)",
  goals: "What would you like to achieve?",
  process: "How do you find and follow up with buyers today?",
  phone: "Business phone",
  linkedin: "Your LinkedIn profile URL",
  delivery: "Send my video by",
  code: "Private withdrawal code",
};
export const forms = {
  demo: ["name", "email", "company", "website"],
  list: [
    "name",
    "email",
    "company",
    "website",
    "offer",
    "target",
    "region",
    "roles",
    "exclusions",
  ],
  audit: ["name", "email", "company", "goals", "process"],
  withdraw: ["code"],
};
export const deliverable =
  "Get company names, websites, decision-makers, verified professional emails, LinkedIn profiles, buying signals where available and personalized outreach drafts.";
export const demo =
  "Tell us about your business and choose how we can reach you. We’ll take it from there. We won’t spoil the surprise.";
export function tally(calls) {
  const booked = new Set(),
    attended = new Set();
  for (const c of calls)
    if (c.id && c.profile && c.decisionMaker && c.interest && c.scheduled) {
      booked.add(c.id);
      if (c.attended) attended.add(c.id);
    }
  return { bookings: booked.size, fees: attended.size };
}
