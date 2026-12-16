export type CityPage = {
  slug: string;
  name: string;
  h1: string;
  paragraphs: string[];
  industries: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
};

export const cities: CityPage[] = [
  {
    slug: "jaipur",
    name: "Jaipur",
    h1: "Software company in Jaipur for firms that sell beyond the city.",
    paragraphs: [
      "Jaipur’s economy is not one market. Johari Bazaar and Sitapura still move gems and jewellery. Textile and handicraft exporters sell to buyers who will never visit a showroom. Hotels and experience operators compete with palace-circuit search results. VKI and Sitapura factories need capability pages a purchase manager can forward. Schools and colleges have a short admission window where a confusing site costs seats. A Jaipur website that only says “we are a leading company” fails all of these buyers.",
      "The buying habit is still relationship-led, and the first meeting is now digital. A wholesaler in Dubai or a retailer in Delhi opens the site, checks whether specifications, minimums and contact paths are obvious, and decides whether a call is worth it. If the page is a scanned catalogue or a template with stock photographs, the call does not happen. We build the page that earns the call: clear offer, proof that is real, and a form or WhatsApp path a person actually answers.",
      "Jewellery brands need more than a gallery. They need collection structure, enquiry routing that does not dump every lead into one inbox, and copy that does not invent certifications. Exporters need English that a European buyer can paste into an internal note, plus spec sheets and a way to request a sample without creating an account. Manufacturers need RFQ flows, not consumer checkout. Schools need dates, fees and documents in one place during the weeks parents decide.",
      "Search demand in Jaipur splits. Some queries are local (“website company in Jaipur”). Some are category queries a national buyer types (“handicraft exporter”, “gemstone manufacturer”). A single homepage cannot rank for both with the same paragraph. We separate the company page, the service pages, and the industry pages, and we do not publish doorway pages for Malviya Nagar, C-Scheme or Sitapura. Those old URLs now point here. Local proof belongs in the content—addresses you will publish, service areas you actually cover—not in twenty near-duplicate landings.",
      "Delivery from this headquarters is straightforward. Discovery is a call plus a written brief. Scope names what is in, what is out, and who supplies photography, product data and approvals. Builds ship to a staging URL. Reviews are weekly, in writing. On-site time in Jaipur happens when the work needs it: a showroom walkthrough, a factory process, a campus content day. It is not a substitute for a scope.",
      "Companies here often under-budget content and over-budget decoration. A 12-page marketing site with real copy, a CMS the team can edit, and a measured enquiry path is a different job from a five-section template. Custom software—dealer portals, admission workflows, order status—starts only after the manual process is described. We will decline a build that has no owner on the client side.",
      "Payment for Indian clients is in INR against milestones. Overseas clients can be billed in USD on the same milestone logic. IP sits with the client on the terms in the statement of work, except for third-party licences and our pre-existing tools. NDAs are signed before we see customer lists, pricing or unreleased designs.",
      "If you are in Jaipur and selling only inside the city, say so. The site should make locality, hours and visit information obvious. If you are in Jaipur and selling to India or abroad, the site should lead with capability and process, and treat the city as the place the team sits—not as the limit of the market.",
      "A practical first engagement for a Jaipur firm is usually one of three things: a marketing site with a real enquiry path, a catalogue or RFQ flow for export or wholesale, or a cleanup of a site that already ranks for the brand name and converts poorly. We price those differently. The marketing site assumes you can supply offers, proof and a person who answers leads within a business day. The catalogue assumes product data exists in a sheet or a system we can read. The cleanup assumes we may keep the domain, the search equity and the accounts, and replace the templates that are slowing the pages down. Software that changes how admissions, orders or dealer claims move is a later conversation, after the manual steps are written down. Bring the current URL, who approves copy, and the month you need to be live. We will tell you on the consultation if that date is real.",
    ],
    industries: [
      { label: "Jewellery", href: "/industries/jewellery" },
      { label: "Textiles and exports", href: "/industries/textiles-exports" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Schools", href: "/industries/schools-colleges" },
    ],
    faqs: [
      {
        question: "Do you meet in Jaipur?",
        answer:
          "Yes, when the work needs a site visit. Routine reviews are on a call and a staging URL so decisions are not waiting on a commute.",
      },
      {
        question: "Will you rank a page for every Jaipur neighbourhood?",
        answer:
          "No. Neighbourhood doorway pages are redirected to this page. We publish a page when the location changes the offer, the proof, or the questions buyers ask.",
      },
      {
        question: "Can the site be in Hindi and English?",
        answer:
          "Yes, when you have a reader who needs Hindi and someone to maintain it. A second language is a content system, not a plugin toggle.",
      },
    ],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    h1: "Software delivery for Delhi, Gurugram and Noida teams.",
    paragraphs: [
      "Delhi NCR is three buying cultures on one map. Delhi still has retail, professional services, education brands and government-adjacent vendors who need a credible public site and a clean enquiry desk. Gurugram buys like a product company: stakeholders, a security questionnaire, and a preference for teams that write things down. Noida mixes product studios, publishers and operations-heavy firms that want tools their floor managers will actually open.",
      "A Jaipur team is a fit when you want senior attention without a second office in the NCR. The overlap is the whole working day. We are on IST. Your stand-ups, your procurement, and your Friday review are in the same window. That is different from a vendor who only appears after US hours.",
      "What we typically take from NCR clients is not “a website” in the abstract. It is a marketing site that a sales team can trust in a pitch, a portal that replaces a shared spreadsheet, or an automation that stops a coordinator retyping leads into a CRM. Gurugram product companies sometimes need a marketing surface that matches the product’s actual maturity—no fake customer logos, no metrics the board has not approved.",
      "Procurement in the NCR is slower than an owner-led firm in Jaipur and faster than a public-sector tender. Expect a vendor form, a GST invoice, and sometimes an infosec review. We will complete a reasonable security questionnaire. We will not pretend to hold certifications we do not hold. If your process requires an on-shore entity or a specific ISO certificate, say that in the first call.",
      "Content for NCR buyers fails when it is written as if every reader is in Connaught Place. A Gurugram SaaS buyer and a Delhi hospital group do not share a homepage. We split industry pages and keep the company story short: who does the work, where the team sits, how decisions are recorded, how IP is assigned.",
      "Travel: we will come to Delhi, Gurugram or Noida for a discovery workshop when the process cannot be seen on a call—plant-adjacent offices, a trading floor’s exceptions, a campus. The build itself does not require us to sit in your office. Weekly reviews stay remote so the project does not pause between visits.",
      "Commercials follow the same three models as the rest of our work: fixed scope when the edges are known, a dedicated pod when the backlog will keep moving, or a retainer for a site and growth system that needs a named owner each month. Invoices are INR by default. USD is available when your finance team pays foreign vendors.",
      "We do not staff a bench in Cyber Hub and we do not rent a WeWork address to look local. The page you are reading is the offer: Jaipur headquarters, IST overlap with the NCR, and work you can review before you pay the next milestone.",
      "What we need from an NCR client before a proposal is narrower than a workshop series. Name the user who is failing today—the salesperson who cannot send a link, the ops lead who retypes leads, the product marketer who cannot publish a page without a ticket. Name the system that already holds the truth: a CRM, a spreadsheet, an ERP, a shared inbox. Name who can approve a screen in under five working days. With those three facts we can say whether the work is a site, an integration, or an automation, and we can refuse the version that needs all three at once. Delhi retail and education brands usually start with the public site and a lead desk. Gurugram product teams usually start with a surface their sales engineers will actually forward. Noida operations teams usually start with the handoff that breaks on Friday afternoon. The proposal quotes one of those, with the others listed as out of scope. Travel for a discovery day is added only if the process cannot be screenshared. Your team does not need to host us to get a weekly build.",
    ],
    industries: [
      { label: "Professional services", href: "/industries/professional-services" },
      { label: "Startups", href: "/industries/startups" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Retail", href: "/industries/retail-local-business" },
    ],
    faqs: [
      {
        question: "Can you work to a Gurugram infosec review?",
        answer:
          "We will answer a proportionate questionnaire and sign an NDA. We will not claim certifications or a SOC report we do not have.",
      },
      {
        question: "Do you have an NCR office?",
        answer:
          "No. The team is in Jaipur. Workshops in Delhi, Gurugram or Noida are scheduled when discovery needs them.",
      },
      {
        question: "How fast can a first version ship?",
        answer:
          "A focused marketing site is often a few weeks after content and approvals move. A portal depends on the integrations and the data you can actually provide.",
      },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    h1: "A Jaipur delivery pod for Bengaluru product and GCC teams.",
    paragraphs: [
      "Bengaluru does not have a shortage of engineers. It has a shortage of teams that will own a bounded outcome—marketing site, internal tool, data cleanup, automation—without turning it into an open-ended staff-augmentation contract. Product companies and GCCs already run large engineering orgs. They still hire outside when the work is off the product roadmap and nobody internal wants to maintain a brochure site or a reporting pipeline.",
      "We are useful in that gap. A Jaipur pod can take a website, a partner portal, an analytics layer or an operations automation while your Bengaluru team stays on the product. The interface is a written scope, a staging environment, and a weekly review. We do not join your sprint as unnamed capacity.",
      "Buyers here are allergic to vague claims, and they should be. We will not put logos on this site that we cannot defend, and we will not quote a velocity number. You will see the people who do the work on the calls. If you need a 40-person account team, we are the wrong firm.",
      "Technical fit is usually Next.js or a similar web stack, PostgreSQL, and practical automation around tools you already pay for. We will not introduce a platform so that the proposal looks modern. If your GCC mandates a cloud tenant, a VPC, and a named security owner, that constraint goes into the scope before a price.",
      "Timezones are not the hard part. Bengaluru and Jaipur share IST. The hard part is decision latency: a brief that waits two weeks for brand, legal and product to disagree in comments. We design reviews so one person on your side can approve a screen. Extra stakeholders are informed. They are not a second approval chain unless you say they are.",
      "SEO and content for Bengaluru companies often lag the product. Category pages are written by whoever had a spare afternoon. We will take that work when you can name the queries you actually want and the pages you are willing to maintain. We will not promise a ranking.",
      "Commercial shape: fixed scope for a defined release, or a dedicated pair-to-pod for a quarter when the backlog is real. Rates are discussed against the scope, not against a blended “India rate card” that hides seniority. Payment in INR or USD.",
      "If you already have an engineering org, use us where that org should not be spending cycles. If you do not have an engineering org, do not hire us to invent a product strategy. Hire us to ship the system you have already decided you need.",
      "Bengaluru evaluations often die in a tool comparison. We will join a technical review and we will show the repository structure, the test approach, and how we ship to a staging URL. We will not staff a free proof-of-concept that is the actual project in disguise. A paid discovery—one or two weeks, a written architecture note, a clickable flow, and a price for the first release—is the right test when the system touches your identity provider, your data warehouse, or a customer-facing flow you cannot roll back casually. GCC stakeholders can join that readout. They should leave with a diagram that names systems you already run, not a new platform. If the conclusion is that an internal team should build it, we will say so. The city has the engineers. The question is whether this particular outcome belongs on their roadmap this quarter. If it does not, a Jaipur pod with a fixed edge is the alternative to letting the work sit in a backlog until the brand is embarrassed by the current site.",
    ],
    industries: [
      { label: "Startups and product teams", href: "/industries/startups" },
      { label: "Data and analytics", href: "/services/data-science-analytics" },
      { label: "AI and automation", href: "/services/ai-automation" },
    ],
    faqs: [
      {
        question: "Will you augment our Bengaluru sprint team?",
        answer:
          "Not as unnamed capacity. We take a defined outcome or a dedicated pod with its own backlog and review.",
      },
      {
        question: "Can you work inside our cloud account?",
        answer:
          "Yes, when access, environment and security rules are part of the scope. We do not need to host everything ourselves.",
      },
      {
        question: "Do you sign an NDA before a technical discussion?",
        answer:
          "Yes. Customer data, unreleased product detail and pricing stay under NDA.",
      },
    ],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    h1: "Web and software for Mumbai finance, trade and media firms.",
    paragraphs: [
      "Mumbai buys on credibility and speed of response. A family office, a trading house, a hospital group, a production company and a consumer brand do not share a brief, but they share a filter: if the site looks improvised, the meeting is shorter. The work is to make the offer, the proof and the next step obvious to someone who has twelve other tabs open.",
      "Finance and professional firms need restraint. No countdown timers, no invented assets under management, no team photographs you do not have rights to use. The site has to survive a compliance read. Forms should collect only what a partner is willing to see in an inbox. We will ask what you are allowed to publish before we design a page that legal will delete.",
      "Trade and distribution businesses—textiles, commodities, industrial supply—need specification, coverage and a way to request a rate or a sample. A consumer-style shop is usually the wrong pattern. An RFQ with the fields your sales desk already asks on the phone is the right one. We have the same conversation with Jaipur exporters; the Mumbai version adds the pace and the number of internal approvers.",
      "Media and hospitality brands in the city often arrive with a large photography library and a weak information architecture. The job is structure and performance, not another photoshoot. Pages have to load, editors have to be able to publish without a developer, and ticket or reservation intent has to land somewhere a person monitors.",
      "We do not keep a Mumbai office. Reviews are on IST, which is your office day. If a discovery day at your premises will save two weeks of misunderstood process—especially in operations or branches—we will schedule it. The build does not depend on us commuting.",
      "SEO in Mumbai categories is crowded. Ranking for a head term is not a six-week task, and we will say that in the proposal. Technical cleanup, a page that matches the query, and internal links from services and industries are the work we will commit to. Reporting is traffic and enquiries you can reconcile, not a dashboard of impressions.",
      "Budgets in the city are often larger, and so is the cost of a wrong scope. We would rather write a smaller first release—public site plus one operational workflow—than a platform diagram. Phase two is a new proposal, not a verbal promise.",
      "Invoices can be INR or USD. Milestones are tied to reviewable deliveries: approved design, staging, production, and a short hypercare window. You own the code and the accounts on the terms in the statement of work.",
      "Mumbai timelines slip when brand, legal and the business owner are three approvers who have not met. We ask for a single approver and a review slot on the calendar before kickoff. Legal can have a defined pass on claims and on the privacy notice. Brand can have a defined pass on the visual system. Neither pass is allowed to reopen the information architecture after it has been signed, unless you accept a change order. For trading and distribution firms, the equivalent risk is product data that lives in someone’s inbox. We will not design a catalogue of 400 SKUs against a promise that the sheet will arrive later. The first release covers the categories you can document now. Branches and cities you serve are listed factually—if you cover western India from a Mumbai desk, say that, and link to the service that fulfills it. We will not publish a page per neighbourhood. The work is the offer and the operating path, reviewed weekly from Jaipur during your business hours. Bring the current site and the name of the single approver.",
    ],
    industries: [
      { label: "Professional services", href: "/industries/professional-services" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Logistics and trade", href: "/industries/logistics-ecommerce" },
    ],
    faqs: [
      {
        question: "Can legal review the copy before launch?",
        answer:
          "Yes. Put that review on the timeline. We will not launch copy your compliance team has not seen when you have told us it must.",
      },
      {
        question: "Do you integrate with tools our Mumbai team already uses?",
        answer:
          "When the tool has an API or a documented export and someone on your side owns the account. The integration is a scope line, not an assumption.",
      },
      {
        question: "Will you staff an on-site developer?",
        answer:
          "No. Delivery is remote from Jaipur, with planned visits when discovery needs them.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    h1: "Systems for Pune manufacturers and product teams.",
    paragraphs: [
      "Pune’s work splits between factories and software. Auto and industrial suppliers around the city need a public site a purchase engineer can trust and, often, a private way to exchange drawings, RFQs and status without email attachments. Product companies in the IT parks need the opposite problem solved: a marketing and onboarding surface that does not steal time from the product team.",
      "Manufacturing sites fail in a specific way. They list every machine, hide the lead time, and offer a contact form that asks for nothing a salesperson can quote. We start from the RFQ: what a buyer must send, what you will not quote, which plants or categories you actually serve. The page is a filter, not a brochure.",
      "Hinjewadi and Kharadi companies already know how software is built. They hire us when they want that discipline applied to a non-core surface—partner portal, documentation site, internal report—without hiring another full-time team. The engagement is a scope or a pod, with a staging link their Pune reviewers can open during the working day.",
      "Language and proof matter. Export-oriented suppliers need English that is specific: materials, tolerances, markets served. Domestic suppliers may need a shorter Hindi summary if dealers ask for it. We will not machine-translate a technical page and call it localisation.",
      "Data work shows up as spreadsheets that have become the system of record: dispatch, quality holds, dealer claims. We will automate a slice of that when the sheet has an owner and the exceptions are describable. We will not sell a “digital transformation” programme that starts with a tool inventory and never ships a workflow.",
      "Pune and Jaipur share IST, so reviews do not need a special overlap window. The constraint is plant schedules. If your approver is on the shop floor until evening, we set the review then, and we keep the written note short enough to read on a phone.",
      "We will visit a plant when the process cannot be understood from photos and a call. That visit is discovery, billed as such, not a standing on-site retainer. Build and QA happen in our environment and in yours if you require deployment into a client VPC.",
      "Commercials are milestone-based in INR, or USD if the contracting entity is outside India. IP assignment and NDA terms are in the statement of work before build starts. Third-party fonts, maps and component licences stay under their own terms and are listed, not buried.",
      "Pune manufacturers should expect us to ask uncomfortable commercial questions early: which categories you want enquiries for, which you are capacity-constrained on, and which certifications a buyer will ask to see before a factory visit. The site is not the place to imply a capability the plant does not run. Product companies should expect the opposite question: what the product does in one paragraph a non-user can repeat, and which integration is in the first release. Both kinds of client get the same delivery mechanics. A staging URL, a changelog, and a Friday note that says what moved and what is blocked on you. If the block is content, we stop rather than filling space with generic industrial copy. Hinjewadi reviewers who want to see tests and a deployment path will get them. Shop-floor approvers who only have a phone will get screens that make sense at that size, because their dealers will open the same pages that way. The engagement does not require a Pune office from us, and we will not quote one. If you need a first release before a buyer visit or a dealer meet, say the date in the first call so the scope can be cut to what that date can hold.",
    ],
    industries: [
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Logistics", href: "/industries/logistics-ecommerce" },
      { label: "Startups", href: "/industries/startups" },
    ],
    faqs: [
      {
        question: "Can you handle drawing or document exchange?",
        answer:
          "Yes, as a scoped portal with access control. We need to know file sizes, who approves access, and how long files must be kept.",
      },
      {
        question: "Do you replace our ERP?",
        answer:
          "Not as a first project. We integrate or wrap a workflow around the system you already run when that system has an interface we can use.",
      },
      {
        question: "Is a plant visit required?",
        answer:
          "Only when the process is unclear from documents and calls. Many RFQ sites do not need one.",
      },
    ],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    h1: "Web, data and automation for Hyderabad pharma, IT and GCC teams.",
    paragraphs: [
      "Hyderabad buyers arrive from three places: pharma and life sciences, product and IT services firms, and GCC teams attached to a foreign parent. Each has a different tolerance for risk. A pharma marketing site cannot improvise claims. A product firm wants speed and a clean handover. A GCC wants a vendor who can sit inside an existing security process without performing a maturity they do not have.",
      "We take work that has an edge. A corporate site and a therapy-area structure that medical and legal can review. A partner or investigator portal with an access model someone has written down. A reporting layer on data you already store, with a named definition for each number. An automation that removes a repeated handoff between two teams. We do not take “AI for the enterprise” as a brief.",
      "HITEC City and the surrounding corridor already employ delivery managers. The reason to use a Jaipur firm is focus and seniority on a small system, not a lower line on a rate card. If the comparison is purely hourly, a bench vendor will look cheaper until the rework. Our proposals name who reviews the work and what “done” means.",
      "IST overlap is full. Your Hyderabad stand-up and our build review can be the same morning. Written notes follow the call the same day. If your parent company sits in the US or Europe, we add a defined overlap for that stakeholder—see the global delivery page—without pretending the whole pod works those hours.",
      "Content in pharma and regulated spaces is your responsibility to approve. We will draft from source material you provide and we will track changes. We will not invent clinical or financial claims to fill a layout. If approvals take weeks, the timeline moves. We do not launch “meanwhile”.",
      "Technical defaults are boring on purpose: a modern web stack, a database we can operate, access through your identity provider when you have one, and logs that mean something. Novel architecture is a decision, not a default.",
      "Travel to Hyderabad is for workshops that unlock a stuck discovery, not for attendance. Most engagements never need it. When they do, it is scheduled and scoped.",
      "Payment is INR or USD against milestones. IP transfers as the statement of work says, after the related invoice is paid. Open-source components remain under their licences. An NDA is standard before we see pipelines, customer lists or unreleased claims.",
      "Hyderabad GCCs sometimes ask for a rate card and a bench. We do not sell either. We sell a release. The first document you get is a one-page boundary: users, systems touched, data we will not copy into our own accounts, and the person on your side who can say a screen is acceptable. Pharma and hospital-adjacent marketing teams get an extra line for claim review. Product teams get an extra line for what happens to the repository when the engagement ends—it is yours, in your organisation, not in a vendor account you can be locked out of. If your parent company wants a vendor assessment, send it before the proposal so we can decline cleanly if a required certification is missing. Discovery can include a short working session with the Hyderabad owner and, if needed, one overlap call with the foreign stakeholder. After that, status is written. We will not run a daily standup to narrate tasks your engineering managers already know how to read in a pull request. Send the security questionnaire with the brief if a parent company will block kickoff without it. If there is no questionnaire, say that too, so the proposal does not wait on a review that will never arrive.",
    ],
    industries: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Data and analytics", href: "/services/data-science-analytics" },
      { label: "Startups", href: "/industries/startups" },
    ],
    faqs: [
      {
        question: "Will you write regulated claims?",
        answer:
          "We draft only from material you supply, and your regulatory owner approves it before publication.",
      },
      {
        question: "Can a US parent join reviews?",
        answer:
          "Yes, in a scheduled overlap. The day-to-day build stays on IST with your Hyderabad counterpart.",
      },
      {
        question: "Do you provide staff augmentation?",
        answer:
          "No. We contract for a scope or a dedicated pod with its own outcomes.",
      },
    ],
  },
  {
    slug: "chennai",
    name: "Chennai",
    h1: "Capability sites and systems for Chennai industry and software firms.",
    paragraphs: [
      "Chennai’s industrial belt and its software corridor hire for different reasons, and the websites often get swapped by mistake. An auto-component or engineering firm needs specifications, plant capability and an RFQ a purchase team can complete. A product company needs a precise explanation of the product and a way to start a trial or a sales conversation. Using one template for both wastes the enquiry.",
      "Manufacturing buyers in and around the city are specific. They ask about processes, capacity, quality certifications you actually hold, and export markets you already serve. If a certification is in progress, the page should say that. We will not design a badge row for documents you cannot produce. The same rule applies to customer names.",
      "Software firms in Chennai often have strong delivery reputations and a site that still reads like a 2016 services catalogue: every technology listed, no point of view. We cut the list to the work you want next year’s pipeline to reflect, and we build pages a buyer can send internally. SEO follows that editorial choice. It does not lead with a pile of city-plus-keyword URLs.",
      "SaaS and services firms selling outside India need the global delivery basics on the site itself: timezone overlap, how IP is assigned, how you communicate. We practice those terms and we can build the site that states them without theatre. If you want a page that implies a Chennai headquarters we do not have, we will not write it. Our headquarters is Jaipur. We deliver to Chennai clients remotely.",
      "Operations tools show up as dealer complaints, service logs and shipment questions sitting in inboxes. A small portal or a disciplined shared workflow is often enough. We scope the smallest version that removes the repeated email, then stop. A second phase is a new decision.",
      "Reviews fit inside the IST day. If your plant review is early and your software review is late, we pick one standing slot and keep it. Extra meetings are for decisions that are blocked, not for status that could have been a note.",
      "A visit to Chennai is justified when we cannot see the process otherwise—a line, a warehouse, a service centre. It is planned. It is not how the code gets written.",
      "Commercial terms match the rest of the firm: fixed scope, dedicated team, or retainer. INR invoices for Indian entities, USD when the contract requires it. You receive the repository, the DNS and analytics access, and a short operating note at handoff.",
      "Chennai industrial buyers often arrive with a PDF profile and a request to “put it online”. That PDF is a start and it is not a site. We pull out the facts a purchase engineer needs—processes, materials, markets, certifications you hold—and we drop the adjectives. Software firms arrive with the opposite artefact: a long services menu. We ask which three offers should generate next year’s conversations and we build those pages properly, including who the work is not for. Both paths include a form that matches how your coordinators already qualify a lead, so the inbox is not a pile of “need quotation” with no specification attached. SEO is then a matter of internal links from the relevant service and industry pages, not a set of doorway URLs for every Tamil Nadu district. If you sell through dealers, say how a dealer is appointed. If you sell direct to plants, say the minimum information required for a quote. We would rather launch ten accurate pages than forty thin ones. Reviews happen on IST. A plant visit is scheduled only when photographs and process notes are not enough to write those ten pages honestly.",
    ],
    industries: [
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Startups", href: "/industries/startups" },
      { label: "Logistics", href: "/industries/logistics-ecommerce" },
    ],
    faqs: [
      {
        question: "Can the site list certifications?",
        answer:
          "Only ones you can show. We will link or describe them accurately and leave the rest off the page.",
      },
      {
        question: "Do you support Tamil and English?",
        answer:
          "When you have readers who need Tamil and an owner for that copy. We will not auto-translate technical pages.",
      },
      {
        question: "How are changes after launch handled?",
        answer:
          "A retainer with a named monthly capacity, or quoted change requests. We do not leave a site without an owner.",
      },
    ],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    h1: "Catalogue, export and operations sites for Ahmedabad businesses.",
    paragraphs: [
      "Ahmedabad sells physical things with precise commercial terms: textiles, chemicals, pharmaceuticals, engineering goods, and the trading houses around them. The website’s job is to make range, minimums, markets and the next step legible to a buyer who may be in another state or another country. A mood-board homepage with no specification does not survive that buyer.",
      "Textile and apparel exporters need a catalogue that can be maintained—collections, fabrics, compliance notes you are willing to stand behind—and a sample or meeting request that reaches a salesperson. Chemical and pharma-adjacent firms need restraint on claims and a document path for COAs or specs that are actually cleared for sharing. We will ask what is public before we put it on a page.",
      "The city’s businesses are used to direct dealing. Digital work should shorten that dealing, not wrap it in a portal nobody opens. If orders still close on a call, the site should prepare the call: what you make, what you do not make, and what you need from the buyer to quote. Ecommerce is the right model only when you truly fulfil online. Otherwise it adds a cart your team will abandon.",
      "We are not an Ahmedabad studio. We are a Jaipur team that already works with textile and export businesses and can apply that pattern here without pretending the markets are identical. Ahmedabad buyers often move faster on commercial decisions and slower on brand language. The proposal should respect that: fewer workshops, clearer line items.",
      "Gujarati and English both come up. Use Gujarati where your dealers and local customers read it, and keep a maintained English version where export buyers land. Two languages mean two content owners or one owner with time. We will scope the editing workflow, not just the toggle.",
      "Search is a mix of category terms (“cotton fabric exporter”) and company-name queries. We will not publish a grid of Indian city pages that swap Ahmedabad for Surat or Jaipur. This page exists because the business landscape here is specific. Other cities have their own pages for the same reason.",
      "Delivery is remote, IST, with a weekly written review. A visit to a mill or a plant is scheduled when samples, process or photography cannot be judged otherwise. Build, QA and launch do not wait on that visit unless the visit is gathering the content the site cannot launch without.",
      "You can contract in INR. USD is available for overseas buying entities. Scope, NDA and IP assignment are agreed before production work. At handoff you get the code, the content model, and the accounts in your name. We do not keep the site hostage to a monthly fee, though most teams do want a retainer so the catalogue does not freeze.",
      "Ahmedabad catalogues go stale for a boring reason: the person who knows the range is not the person with the CMS login. The first release includes an editing model your merchandising lead can use—collections, specifications, and a clear “do not publish” state for prices or compliance notes that are not cleared. We will not scrape a competitor’s catalogue and we will not invent GSM, counts or certifications to fill a grid. Export buyers should land on English pages that state markets served and how to request a sample. Local dealers can have a Gujarati path if you will maintain it. Chemical and engineering firms get a tighter rule: documents available for download are only those you have marked shareable. The consultation is the right place to decide whether phase one is a public catalogue or a logged-in dealer list. Doing both on day one is how these projects miss the season. Our team reviews on IST from Jaipur. If a mill visit is required to photograph a process you cannot show otherwise, we schedule it as discovery, then return to the build. The city page you are reading is not a template with the name swapped. The offer is the same firm and the same contract shapes; the work itself follows how Ahmedabad businesses actually quote.",
    ],
    industries: [
      { label: "Textiles and exports", href: "/industries/textiles-exports" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Logistics and ecommerce", href: "/industries/logistics-ecommerce" },
    ],
    faqs: [
      {
        question: "Is an online store required?",
        answer:
          "Only if you take and fulfil orders online. Many Ahmedabad exporters convert better with a catalogue and a structured enquiry.",
      },
      {
        question: "Can dealers get a login?",
        answer:
          "Yes, as a scoped portal: price lists or availability for approved accounts, not a public discount page.",
      },
      {
        question: "Do you visit mills or plants?",
        answer:
          "When the content or the process depends on seeing them. The visit is planned discovery, not a default.",
      },
    ],
  },
];

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}
