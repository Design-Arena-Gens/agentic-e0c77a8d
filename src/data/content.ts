export const navigationLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Integrations", href: "#integrations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const primaryFeatures = [
  {
    title: "Adaptive Automation",
    description:
      "Build autonomous flows that evolve with live data, learning from every execution to improve outputs automatically.",
    icon: "💡",
  },
  {
    title: "Visual Orchestration",
    description:
      "Design complex multi-step processes with our drag-and-drop canvas, complete with real-time validation and simulation.",
    icon: "🕹️",
  },
  {
    title: "Human-in-the-Loop",
    description:
      "Keep experts in control with checkpoint approvals, feedback capture, and versioned change history for every deployment.",
    icon: "🧠",
  },
  {
    title: "Observability Stack",
    description:
      "Monitor execution health with granular tracing, cost attribution, and anomaly alerts delivered directly to Slack.",
    icon: "📈",
  },
];

export const workflowSteps = [
  {
    title: "Map your domain",
    description:
      "Define your entities, relationships, and guardrails. Our schema builder verifies constraints as you type.",
  },
  {
    title: "Compose the agents",
    description:
      "Drag capabilities onto the canvas to assemble reusable agent skills. Connect them with conditional logic and fallbacks.",
  },
  {
    title: "Verify the loop",
    description:
      "Run deterministic simulations before going live, capture metrics, and export audit-ready runbooks automatically.",
  },
  {
    title: "Launch with confidence",
    description:
      "Promote flows to production with one click. We handle scaling, scheduling, and progressive rollouts for you.",
  },
];

export const integrations = [
  "Slack",
  "Linear",
  "Notion",
  "Salesforce",
  "HubSpot",
  "Snowflake",
  "BigQuery",
  "Postgres",
  "Zapier",
  "Segment",
  "OpenAI",
  "Azure AI",
];

export const testimonials = [
  {
    quote:
      "Agentic elevated our ops playbooks from spreadsheets to adaptive automation. We ship improvements weekly instead of quarterly.",
    author: "Jenna Ortiz",
    role: "VP Operations, Northwind Labs",
  },
  {
    quote:
      "The observability out of the box is unmatched. We catch drift before our customers notice anything has changed.",
    author: "Derek Chan",
    role: "Head of Platform, Horizon AI",
  },
  {
    quote:
      "Our compliance team finally has the audit trails they need. We can experiment rapidly while staying within policy.",
    author: "Priya Singh",
    role: "Chief Compliance Officer, LedgerOne",
  },
];

export const faqs = [
  {
    question: "Can I deploy flows to my existing infrastructure?",
    answer:
      "Yes. Deploy to our managed runtime or export containers to run inside your own Kubernetes clusters with secure secrets management.",
  },
  {
    question: "How does pricing work?",
    answer:
      "You pay for the compute minutes your flows consume. Dedicated worker pools and enterprise SLAs are available on request.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "Every workspace includes 5,000 monthly automation credits to prototype, iterate, and validate production readiness.",
  },
  {
    question: "Can humans take over during execution?",
    answer:
      "Absolutely. Configure manual checkpoints, approvals, or escalations with targeted notifications across channels.",
  },
];
