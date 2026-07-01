import type { WorkflowItem } from "./types";

export const workflowFilters = [
  { label: "All", value: "all" },
  { label: "Outbound", value: "n8n" },
  { label: "Research", value: "agent" },
  { label: "CRM Ops", value: "hybrid" },
];

export const workflows: WorkflowItem[] = [
  {
    id: "wf-001",
    title: "Cold Email Infrastructure",
    shortDesc:
      "A domain, inbox, sequence, reply-routing, and CRM handoff system for outbound campaigns.",
    longDesc:
      "A cold email infrastructure build that connects lead selection, inbox setup, sending logic, reply classification, booked-call routing, and CRM updates into one operating workflow.",
    category: "Outbound System",
    categoryStyle: "n8n",
    status: "active",
    tech: ["Apollo", "Clay", "Instantly", "HubSpot"],
    triggerType: "Campaign Launch",
    stepsCount: 14,
    complexity: 82,
    problem:
      "Outbound email was scattered across lead lists, sending tools, replies, and manual CRM updates.",
    systemBuilt:
      "A connected email system with sourcing, enrichment, sending, reply triage, appointment handoff, and CRM visibility.",
    toolsUsed: ["Apollo", "Clay", "Instantly", "HubSpot"],
    outcome:
      "Example outcome: lead sourcing, enrichment, personalization, sending, reply routing, and CRM updates connected into one workflow.",
    images: ["/images/workflows/waha1.png"],
    nodes: [
      { label: "Lead Source", type: "trigger" },
      { label: "Enrich", type: "action" },
      { label: "Sequence", type: "output" },
      { label: "Classify Reply", type: "ai" },
      { label: "CRM Handoff", type: "output" },
    ],
  },
  {
    id: "wf-002",
    title: "LinkedIn Pipeline System",
    shortDesc:
      "A workflow for sourcing decision-makers, opening conversations, and routing interest to booking.",
    longDesc:
      "A LinkedIn outbound system that organizes target accounts, tracks connection and message stages, routes positive replies, and keeps CRM records current for sales follow-up.",
    category: "Outbound System",
    categoryStyle: "n8n",
    status: "active",
    tech: ["LinkedIn", "Airtable", "n8n", "HubSpot"],
    triggerType: "Prospect Stage",
    stepsCount: 11,
    complexity: 70,
    problem:
      "LinkedIn outreach lived in manual notes with no clean way to see stage, interest, or handoff status.",
    systemBuilt:
      "A pipeline workflow that tracks target accounts, conversation stages, positive replies, and next-step ownership.",
    toolsUsed: ["LinkedIn", "Airtable", "n8n", "HubSpot"],
    outcome:
      "Example outcome: LinkedIn conversations can move from outreach to CRM handoff without scattered manual tracking.",
    nodes: [
      { label: "Target List", type: "trigger" },
      { label: "Stage Update", type: "action" },
      { label: "Reply Signal", type: "ai" },
      { label: "Book or Nurture", type: "output" },
    ],
  },
  {
    id: "wf-003",
    title: "Lead Intelligence Engine",
    shortDesc:
      "A sourcing and enrichment workflow that turns account criteria into qualified prospect records.",
    longDesc:
      "A lead intelligence system that gathers company and contact data, enriches records, scores ICP fit, flags missing fields, and prepares segmented lists for outbound channels.",
    category: "Research System",
    categoryStyle: "agent",
    status: "active",
    tech: ["Clay", "Apollo", "ChatGPT API", "Airtable"],
    triggerType: "ICP Query",
    stepsCount: 12,
    complexity: 78,
    problem:
      "Prospect lists were inconsistent, under-enriched, and difficult to prioritize before outreach.",
    systemBuilt:
      "An enrichment workflow with source validation, ICP scoring, field completion, and segment assignment.",
    toolsUsed: ["Clay", "Apollo", "ChatGPT API", "Airtable"],
    outcome:
      "Example outcome: raw prospect criteria can become enriched, scored, outreach-ready lead records.",
    images: ["/images/workflows/workflow.png"],
    nodes: [
      { label: "ICP Input", type: "trigger" },
      { label: "Source Leads", type: "action" },
      { label: "Enrich", type: "action" },
      { label: "Score Fit", type: "ai" },
      { label: "Segment", type: "output" },
    ],
  },
  {
    id: "wf-004",
    title: "Personalization Brief System",
    shortDesc:
      "A research workflow that packages account signals into reusable outbound briefs.",
    longDesc:
      "Given a company name or URL, the system reviews public context, extracts relevant business signals, and generates structured notes that can support better outbound personalization.",
    category: "Research System",
    categoryStyle: "agent",
    status: "active",
    tech: ["Python", "Claude 3.5", "DuckDuckGo", "Airtable"],
    triggerType: "Company URL",
    stepsCount: 8,
    complexity: 74,
    problem:
      "Prospect research was slow, inconsistent, and hard to reuse across email and LinkedIn sequences.",
    systemBuilt:
      "A research workflow that turns account context into structured messaging angles and qualification notes.",
    toolsUsed: ["Python", "Claude 3.5", "DuckDuckGo", "Airtable"],
    outcome:
      "Example outcome: prospect research is packaged into a reusable outbound brief.",
    nodes: [
      { label: "Company URL", type: "trigger" },
      { label: "Research", type: "ai" },
      { label: "Synthesize", type: "ai" },
      { label: "Brief Output", type: "output" },
    ],
  },
  {
    id: "wf-005",
    title: "Appointment Handoff System",
    shortDesc:
      "A booking workflow for reminders, ownership, no-show recovery, and CRM appointment visibility.",
    longDesc:
      "An appointment conversion system that connects interested replies to scheduling, reminders, CRM status changes, no-show follow-up, and internal handoff notes.",
    category: "CRM Ops",
    categoryStyle: "hybrid",
    status: "in-progress",
    tech: ["Cal.com", "HubSpot", "Twilio", "n8n"],
    triggerType: "Positive Reply",
    stepsCount: 10,
    complexity: 72,
    problem:
      "Interested prospects could fall through gaps between reply handling, scheduling, reminders, and sales ownership.",
    systemBuilt:
      "A handoff workflow that routes interest to booking, sends reminders, updates CRM status, and creates follow-up paths.",
    toolsUsed: ["Cal.com", "HubSpot", "Twilio", "n8n"],
    outcome:
      "Example outcome: qualified interest can be routed into appointment handoff with fewer manual steps.",
    nodes: [
      { label: "Positive Reply", type: "trigger" },
      { label: "Route", type: "action" },
      { label: "Book", type: "output" },
      { label: "Remind", type: "action" },
      { label: "CRM Update", type: "output" },
    ],
  },
  {
    id: "wf-006",
    title: "CRM Auto-Enrichment Bot",
    shortDesc:
      "New CRM contacts are enriched, scored, and routed into the right follow-up sequence.",
    longDesc:
      "When a contact is created in the CRM, an enrichment workflow collects company context, scores ICP fit, writes enriched properties back to the record, and triggers the appropriate follow-up path.",
    category: "CRM Ops",
    categoryStyle: "hybrid",
    status: "active",
    tech: ["n8n", "Python", "Anthropic SDK", "HubSpot"],
    triggerType: "New CRM Contact",
    stepsCount: 10,
    complexity: 78,
    problem:
      "New leads required manual research, fit scoring, CRM updates, and routing decisions.",
    systemBuilt:
      "A CRM enrichment bot that scores fit, writes structured fields, and routes leads automatically.",
    toolsUsed: ["n8n", "Python", "Anthropic SDK", "HubSpot"],
    outcome:
      "Example outcome: new contacts can be enriched, scored, and routed automatically.",
    nodes: [
      { label: "New Contact", type: "trigger" },
      { label: "Enrich", type: "action" },
      { label: "Score", type: "ai" },
      { label: "Sequence", type: "output" },
    ],
  },
];
