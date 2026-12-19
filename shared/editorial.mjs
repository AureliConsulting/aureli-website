export const entries = [
  {
    status: "published",
    type: "insights",
    author: "Aureli Consulting",
    date: "2026-12-19",
    slug: "meeting-fees",
    title: "When does a meeting earn a fee?",
    summary:
      "Follow one buyer from a scheduled call to a no-show, a reschedule and an attended conversation.",
    sources: ["/pricing"],
    related: ["/faq", "/services/managed-outbound"],
    paragraphs: [
      [
        "Monday · the booking",
        "A purchasing director matches the agreed customer profile, wants to discuss a real project and selects a time. Record the company, decision-maker, reason for interest and meeting ID. This is one qualified booking.",
      ],
      [
        "Wednesday · a no-show",
        "The director misses the call. Keep the original booking in the guarantee count. The performance fee ledger stays empty because nobody attended.",
      ],
      [
        "Friday · the return",
        "The same director accepts a new time and attends. Update the existing record. There is still one qualifying booking and now one earned meeting fee on the performance plan. If the invite had gone to the wrong role, both counts would stay at zero.",
      ],
      [
        "What to compare at review",
        "Put unique bookings alongside attendance and disqualification reasons. A full calendar with low attendance calls for a review of timing and reminders. Consistent attendance from the wrong people calls for a change in targeting.",
      ],
    ],
  },
  {
    status: "published",
    type: "insights",
    author: "Aureli Consulting",
    date: "2026-12-19",
    slug: "choose-an-engagement",
    title: "Who should run your outbound?",
    summary:
      "Use the last ten sales conversations to decide whether to hire, outsource prospecting or fix the system you already have.",
    sources: ["/services", "/pricing"],
    related: ["/services/gtm-engineering", "/book"],
    paragraphs: [
      [
        "Trace the last ten conversations",
        "Write down who started each conversation, why the buyer replied, who followed up and where the next step was recorded. A blank column often points to the first investment to make.",
      ],
      [
        "Few people to talk to",
        "If a founder can close work but has no time to research buyers, managed outbound can take on that routine. Start with one narrowly defined buyer and a reason to speak now.",
      ],
      [
        "Replies keep slipping through",
        "If prospects reply but sales rarely sees the context, follow a single reply from inbox to CRM. A scoped engineering build can assign ownership and surface the original message. Test what happens when two reps own the same account.",
      ],
      [
        "The team wants to own the process",
        "If someone can maintain the workflow but needs help designing it, start collaboratively. Agree who will run the next test and who can change accounts and rules after handover.",
      ],
    ],
  },
];
export function published(list = entries) {
  return list.filter(
    (item) =>
      item.status === "published" &&
      /^([a-z0-9]+-)*[a-z0-9]+$/.test(item.slug) &&
      ["insights", "industries"].includes(item.type) &&
      item.title &&
      item.summary &&
      item.author &&
      /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
      item.sources?.length &&
      item.related?.length &&
      item.paragraphs?.length >= 2,
  );
}
