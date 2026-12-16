export const serviceDataScienceAnalytics = {
  slug: "data-science-analytics",
  name: "Data Science & Analytics",
  shortName: "Data & Analytics",
  primaryKeyword: "data analytics company in Jaipur",
  eyebrow: "Data engineering · BI · forecasting · ML",
  headline: "Pipelines, metrics, and models your Monday meeting can trust",
  headlineAccent: "trust",
  summary:
    "Ingestion, warehouse/BI layers, forecasting, and operational ML — with metric definitions and lineage, not vanity charts.",
  heroSub:
    "We join the systems you already run, define KPIs once, and ship dashboards and models that survive a finance argument.",
  whoFor: {
    title: "Who this service is for",
    items: [
      "Manufacturers tracking production, scrap, and dispatch across plants or job workers",
      "Retail and jewellery brands comparing store, online, and campaign performance",
      "Healthcare groups measuring patient flow, bed occupancy, and department loads",
      "Education institutions analysing admissions, fee collection, and batch outcomes",
      "Hospitality operators reconciling bookings, OTA commissions, and in-house spend",
      "Leaders tired of arguing from memory when a single trusted view would settle the debate",
    ],
  },
  problems: {
    title: "Problems we help solve",
    items: [
      {
        problem:
          "Every department exports its own Excel and the leadership meeting becomes a formatting contest.",
        solution:
          "We define shared metrics, automate ingestion, and publish one dashboard with definitions everyone agrees on.",
      },
      {
        problem:
          "You collect data in ERP, CRM, and web tools but cannot link customer journey to revenue.",
        solution:
          "We design joins and IDs, build a practical warehouse or lakehouse layer, and document lineage so IT can maintain it.",
      },
      {
        problem:
          "Forecasts are guesswork because seasonality, festivals, and supply shocks are not modelled.",
        solution:
          "We apply forecasting methods suited to your volume and history, with scenarios you can stress-test before buying inventory or hiring.",
      },
      {
        problem:
          "Analyst time is spent cleaning exports instead of answering why margins moved.",
        solution:
          "We automate pipelines, validate data quality at source, and alert when feeds break—before bad numbers reach a board slide.",
      },
      {
        problem:
          "Leadership wants AI insights but the underlying records are incomplete or inconsistent.",
        solution:
          "We stabilise foundations first—master data, timestamps, units—then add models or copilots that will not embarrass you in front of the CFO.",
      },
    ],
  },
  deliverables: {
    title: "What we deliver",
    items: [
      {
        name: "Analytics strategy and metric design",
        description:
          "Workshops to define KPIs, dimensions, and ownership so dashboards reflect how the business is run, not how software vendors label fields.",
      },
      {
        name: "Data engineering and pipelines",
        description:
          "Reliable ETL from databases, APIs, files, and SaaS tools into a governed layer ready for reporting and modelling.",
      },
      {
        name: "Business intelligence dashboards",
        description:
          "Interactive views in tools such as Power BI, Looker Studio, Metabase, or similar—role-based access and mobile-friendly layouts.",
      },
      {
        name: "Advanced analytics and forecasting",
        description:
          "Demand planning, churn or repeat patterns, maintenance signals, and segmentation where the data supports credible inference.",
      },
      {
        name: "Enablement and documentation",
        description:
          "Playbooks for your team on refreshing data, interpreting charts, and escalating data-quality issues without opening a ticket every week.",
      },
    ],
  },
  approach: {
    title: "Our approach",
    steps: [
      {
        title: "Frame the question",
        description:
          "We capture the decisions you need to make—pricing, staffing, procurement, marketing mix—and list the minimum data required to support them.",
      },
      {
        title: "Assess data reality",
        description:
          "We inventory sources, sample quality, and gaps. You get a candid read on what is possible in phase one versus what needs cleanup.",
      },
      {
        title: "Build & validate",
        description:
          "Pipelines and dashboards ship incrementally. Stakeholders validate numbers against known periods before anything is called official.",
      },
      {
        title: "Embed & improve",
        description:
          "We train users, set refresh schedules, and maintain a backlog of enhancements driven by the questions leaders ask after go-live.",
      },
    ],
  },
  technologies: [
    "Python",
    "SQL",
    "dbt",
    "PostgreSQL / BigQuery / Snowflake (as suited)",
    "Apache Airflow or similar orchestration",
    "Power BI",
    "Looker Studio",
    "Metabase",
    "Excel / Google Sheets (governed exports)",
  ],
  workNote: "Named case studies publish with approved outcomes. Until then, ask us for a comparable engagement outline.",
  faqs: [
    {
      question: "Do we need a data warehouse before we start?",
      answer:
        "Not always. Small teams sometimes need one governed spreadsheet replacement first. Larger organisations benefit from a warehouse early. We recommend architecture based on volume, sources, and how many people will query data concurrently.",
    },
    {
      question: "Can you work with our existing ERP or Tally exports?",
      answer:
        "Yes. Many Jaipur businesses run on Tally, custom ERP, or industry-specific systems. We automate exports or APIs where available and document any manual steps that remain.",
    },
    {
      question: "How do you handle sensitive patient or student data?",
      answer:
        "We apply role-based access, minimise fields stored in analytics layers, and follow your policies on retention and consent. Legal and compliance sign-off stays with you; we implement technical controls you specify.",
    },
    {
      question: "What is the difference between reporting and data science?",
      answer:
        "Reporting shows what happened with agreed metrics. Data science explores patterns, predicts, or scores—when history is long and clean enough to support it. We do not sell models where a well-built pivot would do.",
    },
    {
      question: "Will our team depend on you forever to change a chart?",
      answer:
        "We aim for enablement. Documentation, naming conventions, and training are part of delivery. Ongoing support is available, but day-to-day tweaks should be possible for your analyst or power user.",
    },
    {
      question: "How long until we see the first useful dashboard?",
      answer:
        "A focused MVP often lands in six to ten weeks if sources are reachable and stakeholders are available for validation. Enterprise-wide programs take longer. We time-box early wins so you see value before the full programme finishes.",
    },
  ],
  relatedIndustries: [
    "manufacturing",
    "healthcare",
    "hospitality",
    "jewellery",
    "schools-colleges",
    "retail-local-business",
  ],
  relatedServices: [
    "digital-transformation",
    "ai-automation",
    "website-software-development",
    "digital-marketing-seo",
  ],
  metaTitle: "Data Engineering, BI & Forecasting | Aanjaneya Technology",
  metaDescription:
    "Data pipelines, metric definitions, BI dashboards, forecasting and operational ML from Jaipur — for India and global buyers who need numbers they can defend.",
  architecture: [
    "Sources (ERP / CRM / sheets / APIs) → ingest + validate",
    "Staging → modelled layer → metric definitions",
    "BI dashboards · forecasts · alerts",
    "Lineage · access · quality monitors",
  ],
  offerings: [
    {
      name: "Metric design",
      description:
        "One definition of revenue, lead, or fulfilment — owned by a named role.",
    },
    {
      name: "Data pipelines",
      description:
        "Scheduled ETL/ELT with validation, alerts, and documentation IT can run.",
    },
    {
      name: "Business intelligence",
      description:
        "Role-based dashboards in Power BI, Looker Studio, Metabase, or similar.",
    },
    {
      name: "Forecasting",
      description:
        "Demand and capacity scenarios with error bands and override rules.",
    },
    {
      name: "Operational ML",
      description:
        "Scoring and anomaly flags that open a ticket — not a slide deck.",
    },
    {
      name: "Lineage & quality",
      description:
        "Know where a number came from and when a feed went stale.",
    },
  ],
  bodySections: [
    {
      title: "Decide the decision before the stack",
      paragraphs: [
        "Leaders call when two departments disagree on revenue, inventory ignores festivals, or marketing cannot prove which channel feeds the showroom. Buying a BI licence first usually fails. We ask which decision hurts most if it stays wrong for another quarter — that sets grain, refresh cadence, and ownership of definitions.",
        "Finance, ops, and sales agree terms before charts exist. Arguments after go-live almost always mean definitions were never settled. We write those definitions into the warehouse layer and the dashboard, so the Monday meeting stops becoming a formatting contest.",
        "Maturity is honest. A manufacturer may need downtime and dispatch reliability before lifetime value. A coaching institute may need batch fill and fee ageing before attribution. Roadmaps respect cash and bandwidth, not vendor upsell curves.",
      ],
    },
    {
      title: "Pipelines you can operate",
      paragraphs: [
        "Indian mid-market stacks mix cloud SaaS, on-prem ERP, WhatsApp-led sales, and Excel. We map ID breaks and propose patterns your admin can sustain. Nightly refresh is fine when that answers the operational question; real-time is a cost you justify.",
        "Quality work is unglamorous and required: nulls, duplicates, unit mismatches, feed alerts. Leaders should know when numbers are provisional. Dashboards are role-shaped — exceptions on a phone for the plant head, consolidated margin with drill-down for the director. Forty charts on one page do not ship.",
        "Lineage is part of delivery. If someone asks “where did this number come from?”, the answer is a documented path, not a tribal memory.",
      ],
    },
    {
      title: "Models that close the loop",
      paragraphs: [
        "Forecasting, segmentation, and anomaly detection earn a place when history is long enough and the decision is large enough. We show error bands and when to override with judgement. Predictions that only live in slides are incomplete — reorder points, lead scores, and maintenance tickets are the point.",
        "We coordinate with our AI practice when a score should trigger a WhatsApp or CRM workflow. Analytics becomes operational when it changes what happens on Tuesday afternoon.",
        "Delivery is from Jaipur with IST reviews for India and scheduled overlap for global buyers. Enablement is part of the job: naming, training, and a handoff your analyst can continue without us in the room every week.",
      ],
    },
  ],
} as const;