export const serviceAiAutomation = {
  slug: "ai-automation",
  name: "AI & Automation",
  shortName: "AI & Automation",
  primaryKeyword: "AI automation company in Jaipur",
  eyebrow: "AI · RAG · automation · MLOps",
  headline: "Applied AI with retrieval, evaluation, and human override",
  headlineAccent: "retrieval",
  summary:
    "RAG assistants, document intelligence, WhatsApp ops bots, and workflow automation — with evals, logs, and escalation paths.",
  heroSub:
    "We ship systems that cite approved sources, fail closed when confidence is low, and leave an audit trail your ops lead can trust.",
  whoFor: {
    title: "Who this service is for",
    items: [
      "Operations teams retyping data between WhatsApp, CRM, and billing systems",
      "Customer support groups answering the same policy questions dozens of times daily",
      "HR and admin units processing leave, documents, and onboarding checklists manually",
      "Sales coordinators drafting quotes from spreadsheets with copy-paste errors",
      "Manufacturing offices chasing status updates that should flow from the shop floor",
      "Leaders curious about AI but unwilling to gamble customer trust on black-box pilots",
    ],
  },
  problems: {
    title: "Problems we help solve",
    items: [
      {
        problem:
          "Staff spend hours moving information between tools that were never connected.",
        solution:
          "We design integrations and triggered workflows so events in one system create the right records, messages, and tasks elsewhere.",
      },
      {
        problem:
          "A vendor sold an AI chatbot that hallucinates prices or policies and embarrasses you in front of customers.",
        solution:
          "We ground assistants in approved knowledge, add escalation to humans, and test edge cases before anything customer-facing goes live.",
      },
      {
        problem:
          "Approvals stall in email threads with no audit trail of who said yes.",
        solution:
          "We digitise approval paths with notifications, deadlines, and logs that finance and compliance can trace.",
      },
      {
        problem:
          "Reports are assembled by hand every Monday while the same extracts could run automatically.",
        solution:
          "We schedule data pulls, validations, and distribution to the inboxes or channels your leadership already checks.",
      },
      {
        problem:
          "Leadership wants AI everywhere but no one owns data hygiene or change management.",
        solution:
          "We pilot one painful process end-to-end, measure hours saved and error reduction, then expand with playbooks your team co-writes.",
      },
    ],
  },
  deliverables: {
    title: "What we deliver",
    items: [
      {
        name: "Process mapping and automation roadmap",
        description:
          "Time-and-motion clarity on candidate tasks, ROI thinking, and risk notes—human-in-the-loop where judgement matters.",
      },
      {
        name: "Integration and workflow automation",
        description:
          "Connectors between CRM, ERP, email, WhatsApp, forms, and cloud storage using maintainable scripts or platforms your IT approves.",
      },
      {
        name: "Document and data extraction",
        description:
          "Structured capture from invoices, forms, IDs, or PDFs with review queues when confidence scores dip below your threshold.",
      },
      {
        name: "Internal AI assistants",
        description:
          "Search and Q&A over policy manuals, product specs, or SOPs—private to your organisation with access controls.",
      },
      {
        name: "Monitoring, retraining, and support",
        description:
          "Logs, failure alerts, and periodic reviews so automations stay aligned when prices, SKUs, or regulations change.",
      },
    ],
  },
  approach: {
    title: "Our approach",
    steps: [
      {
        title: "Observe",
        description:
          "We shadow or interview the people doing the work, capture volumes and error costs, and shortlist automations that are narrow and valuable.",
      },
      {
        title: "Prototype",
        description:
          "A small proof runs on real data in a sandbox. Stakeholders see outputs and failure modes before production commitments.",
      },
      {
        title: "Deploy safely",
        description:
          "Rollouts include permissions, rollback plans, and training. Customer-facing AI always has a human escape hatch.",
      },
      {
        title: "Scale with governance",
        description:
          "We document ownership, change processes, and metrics so new automations do not sprawl into unmaintainable spaghetti.",
      },
    ],
  },
  technologies: [
    "Python",
    "Node.js",
    "Microsoft Power Automate",
    "Zapier / Make (when appropriate)",
    "LLM APIs with retrieval (RAG)",
    "Vector databases",
    "WhatsApp Business API",
    "OCR pipelines",
    "PostgreSQL",
  ],
  workNote: "Named case studies publish with approved outcomes. Until then, ask us for a comparable engagement outline.",
  faqs: [
    {
      question: "Is AI automation only for large enterprises?",
      answer:
        "No. Mid-size Jaipur businesses often win fastest on one repetitive process—quote PDFs, appointment reminders, inventory alerts—because fewer layers must approve the pilot.",
    },
    {
      question: "Will automation replace our staff?",
      answer:
        "Our focus is removing tedious steps so people handle judgement, relationships, and exceptions. We discuss role impact openly and design handoffs so teams feel assisted, not sidelined.",
    },
    {
      question: "How do you keep customer-facing AI accurate?",
      answer:
        "We restrict sources to approved documents, forbid open-ended promises on pricing or medical advice, log conversations, and route uncertain queries to staff. We do not launch without a test script your team signs off on.",
    },
    {
      question: "Can you automate WhatsApp-heavy sales workflows?",
      answer:
        "Yes, within Meta policies. Common patterns include structured enquiry capture, template-based follow-ups, and CRM sync. Broadcast and promotional rules are respected to protect your number quality.",
    },
    {
      question: "What if our data lives only in Excel today?",
      answer:
        "We can start there with guarded exports and validation, while planning a move to databases if volume grows. Automation on shaky spreadsheets without checks usually creates faster mistakes—not fewer.",
    },
    {
      question: "How do you price automation projects?",
      answer:
        "Discovery is scoped separately. Build pricing reflects integrations, exception handling, and monitoring—not vanity AI demos. After launch, support retainers are optional and sized to criticality.",
    },
  ],
  relatedIndustries: [
    "manufacturing",
    "healthcare",
    "retail-local-business",
    "hospitality",
    "coaching-institutes",
    "startups",
  ],
  relatedServices: [
    "data-science-analytics",
    "digital-transformation",
    "website-software-development",
    "digital-marketing-seo",
  ],
  metaTitle: "AI Automation, RAG & MLOps | Aanjaneya Technology",
  metaDescription:
    "Applied AI from Jaipur: RAG over private docs, document intelligence, WhatsApp ops bots, evaluation sets, and human override — for India and global buyers.",
  architecture: [
    "Sources → chunking / OCR → embeddings → vector store",
    "Query → retrieval → grounded generation → confidence gate",
    "Low confidence → human queue · High confidence → answer + citations",
    "Logs · eval set · access control · rollback",
  ],
  offerings: [
    {
      name: "RAG assistants",
      description:
        "Private Q&A over SOPs, rate cards, and manuals with citations and access control.",
    },
    {
      name: "Document intelligence",
      description:
        "Extract structured fields from invoices, IDs, and forms with review when scores drop.",
    },
    {
      name: "WhatsApp ops bots",
      description:
        "Qualified capture, routing, and template follow-ups inside Meta policy windows.",
    },
    {
      name: "Workflow automation",
      description:
        "CRM, sheets, email, and ERP events chained with retries and owner alerts.",
    },
    {
      name: "Evaluation & guardrails",
      description:
        "Golden questions, refusal rules, and dashboards for hallucination and latency.",
    },
    {
      name: "MLOps basics",
      description:
        "Versioned prompts/models, monitoring, and a change process your team can run.",
    },
  ],
  bodySections: [
    {
      title: "Architecture before prompts",
      paragraphs: [
        "Most failed AI pilots start with a chatbot demo and no data boundary. We start with sources, access, and the decision the system is allowed to make. Retrieval-augmented generation (RAG) is the default for policy and product answers: the model may only speak from retrieved chunks, and every answer can show its source.",
        "Where the outcome must be exact — prices, inventory, booking slots — we use rules and APIs, not free-form generation. Where layout is stable — invoices, KYC packs — we use OCR and extraction with a human queue below a confidence threshold. Generative drafting is reserved for internal first drafts, not unsupervised customer promises.",
        "As an AI automation partner working from Jaipur for India and overseas clients, we document triggers, inputs, outputs, and exceptions with the people who live the process. Staff who help design the workflow will flag festival weeks and edge cases; staff handed a mystery bot will work around it.",
      ],
    },
    {
      title: "WhatsApp, CRM, and the tools you already pay for",
      paragraphs: [
        "In India, WhatsApp is often the real CRM. We design flows that capture structured fields, open a prefilled sales chat, and copy the same brief into the system finance actually opens. Templates, opt-in, and session windows are respected so number quality stays intact.",
        "Integrations favour credentials IT can rotate, webhooks you can log, and code in a repository you own. If a SaaS licence already includes the automation, we use it before custom code. Custom appears when the exception path is the product.",
        "Production systems ship with logs: what ran, what failed, what a human overrode. Metrics are hours saved, error rate, and response time — not “AI transformation” slides.",
      ],
    },
    {
      title: "Evaluation, governance, and expansion",
      paragraphs: [
        "Before customer-facing launch we run an evaluation set your team helps write: questions that must cite source A, questions that must refuse, and adversarial prompts that try to extract private data. Failing the eval blocks the release.",
        "Ownership is named. Prompt or model changes go through a short change note. Failed pilots are retired with lessons captured. Successful ones become templates for the next department.",
        "When automation needs cleaner master data or a new admin screen, our data and software practices join the same engagement lead — one accountable team, not three vendors arguing about the handoff.",
      ],
    },
  ],
} as const;