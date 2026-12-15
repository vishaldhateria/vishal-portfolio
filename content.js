/* Vishal Dhateria — portfolio content and behaviour.
   Edit the data below to update the site. No build step. */

const LINKEDIN = "https://www.linkedin.com/in/vishal-dhateria/";
const CONTACT_EMAIL = ""; // add an address here to show "email + copy email" in Contact

/* ---------------- Content ---------------- */
const CAPABILITIES = [
  { title: "Take an AI product from zero to production",
    proof: "Built a financial document-analysis platform 0→1: multi-agent architecture, OCR, vector search and containerised deployment.",
    tags: ["LangChain", "Mistral OCR", "Vector DBs", "Docker"] },
  { title: "Ship document AI that cites its sources",
    proof: "Built an AI platform for private-equity investor-relations teams end to end: cited retrieval, fund-aware analysis and AI-drafted DDQ responses. Live today.",
    tags: ["RAG", "Azure OpenAI", "MCP", "Connectors"] },
  { title: "Scale platforms under real load",
    proof: "Scaled an AI assessment platform to 200,000+ concurrent users, with AI proctoring and auto-grading in production.",
    tags: ["AWS", "Azure Functions", "Node.js", "MongoDB"],
    viz: { kind: "meter", on: 20, total: 20, label: ["200,000+ concurrent", "Proctoring", "Auto-grading"] } },
  { title: "Design governed data platforms",
    proof: "Designed a Microsoft Fabric remediation with governed Bronze, incremental Silver and reporting Gold layers.",
    tags: ["Microsoft Fabric", "Power BI", "Apache Spark", "ETL"] },
  { title: "Make CRM integrations trustworthy",
    proof: "Audited 983 leads and 6,603 contacts, then built record-ID upserts, duplicate prevention and failure-path reporting.",
    tags: ["Zoho CRM", "Enterprise APIs", "Data quality"],
    viz: { kind: "meter", on: 81, total: 120, label: ["81 duplicate groups", "63 leads", "983 audited"] } },
  { title: "Lead teams and own the release",
    proof: "Led teams of up to 15 across backend, frontend, DevOps and AI/ML. Cut release cycles about 30% with end-to-end CI/CD.",
    tags: ["Engineering management", "CI/CD", "LLMOps", "Mentoring"] },
];

// Slides, newest first. `tl` = label on the timeline, `at` = timeline position (chronological).
const ROLES = [
  { ghost: "2025", tl: "Lead Engineer", yr: "2025", at: 3,
    company: "Neev · Pune, hybrid", title: "Lead Software Engineer", dates: "Nov 2025 — Present",
    summary: "AI and data product delivery across ConstructionTech and internal business platforms.",
    cols: [
      { label: "2025 —", title: "GTM intelligence & CRM", pts: [
        "Lead AI-assisted GTM workflows: company sourcing, <b>ICP scoring</b>, enrichment governance and Zoho CRM sync.",
        "Audited <b>983 leads</b> and <b>6,603 contacts</b>; found <b>81 duplicate groups</b> affecting 63 leads and turned it into product rules.",
        "Defined record-ID upserts, duplicate prevention, bulk processing and failure-path reporting."],
        tags: ["Python", "FastAPI", "Zoho CRM", "LLM / RAG"] },
      { label: "2025 —", title: "Meeting intelligence & data platforms", pts: [
        "Designed <b>Meeting Pulse</b>: Teams transcripts into account-level sentiment and health signals.",
        "Shape estimating and <b>BIM/Revit</b> data workflows with traceability to source elements.",
        "Designed a <b>Microsoft Fabric</b> Bronze / Silver / Gold remediation to stop repeated full processing."],
        tags: ["Microsoft Fabric", "Power BI", "React", "TypeScript"] },
    ] },
  { ghost: "NOW", tl: "Independent", yr: "Now", at: 4,
    company: "Independent consulting", title: "Forward Deployed AI Engineer", dates: "Client builds · ongoing",
    summary: "AI on a client's own documents and systems, inside their own cloud accounts, with a source for every answer.",
    cols: [
      { label: "Live", title: "AI platform for private equity", pts: [
        "Built end to end: document ingestion, <b>retrieval that cites its source</b>, fund-aware analysis.",
        "AI-drafted <b>due-diligence questionnaire</b> responses, CRM and portfolio connectors.",
        "Deployable to cloud, private cloud or on-prem."],
        tags: ["RAG", "Azure OpenAI", "Vector search", "MCP"] },
      { label: "Delivered", title: "Modernisation & data security", pts: [
        "Moved old business software to a <b>modern ERP</b>, reconciled against month-end totals.",
        "Rebuilt a core database into a <b>locked-down environment</b>: access control, encryption, backups, monitoring.",
        "Built four vertical platforms: <b>Doctor OS</b>, <b>Hostipal</b>, <b>Navis</b>, <b>QuickFMS</b>."],
        tags: ["ERP", "SQL", "Power BI", "Claude"] },
    ] },
  { ghost: "2023", tl: "Eng. Manager", yr: "2023", at: 2,
    company: "Assessfy · Mumbai", title: "Engineering Manager", dates: "Apr 2023 — Oct 2025",
    summary: "Led engineering for an AI-powered assessment platform, working directly with clients.",
    cols: [
      { label: "2023 — 2025", title: "Scale & integrity", pts: [
        "Scaled infrastructure to <b>200,000+ concurrent users</b> with high availability.",
        "Designed AI proctoring: <b>dual proctoring</b>, face mapping and object detection.",
        "Shipped AI <b>auto-grading</b> and project-based learning from client requests."],
        tags: ["AWS", "Azure", "Docker", "MongoDB"] },
      { label: "2023 — 2025", title: "Delivery & teams", pts: [
        "Built end-to-end CI/CD, cutting release cycles <b>~30%</b>.",
        "Led cross-functional teams across DevOps, backend, frontend and AI/ML.",
        "Used Copilot, Cursor and Claude Code to ship client MVPs fast."],
        tags: ["CI/CD", "RESTful APIs", "Node.js", "Claude Code"] },
    ] },
  { ghost: "2020", tl: "Senior Engineer", yr: "2020", at: 1,
    company: "Assessfy · Mumbai", title: "Senior Software Engineer", dates: "Oct 2020 — Aug 2023",
    summary: "Built the Assessfy platform and, later, the Seagull recruitment platform.",
    cols: [
      { label: "2022 —", title: "Assessfy platform", pts: [
        "Directed <b>12 engineers</b> building on Llama 3.2 and ChatGPT, serving <b>15,000+ students</b>.",
        "Architecture on Azure Functions and Docker to cut operating costs.",
        "Mentored 4 junior engineers and drove <b>LLMOps</b> adoption."],
        tags: ["Llama 3.2", "ChatGPT", "Azure Functions", "LLMOps"] },
      { label: "2025", title: "Seagull platform", pts: [
        "AI <b>profile matching</b> and auto-scheduling to cut time-to-hire.",
        "AI proctoring and job posting across <b>100+ universities</b>.",
        "Built for data privacy and ethical AI in recruitment."],
        tags: ["AWS", "MySQL", "AI matching"] },
    ] },
  { ghost: "2018", tl: "Senior Engineer", yr: "2018", at: 0,
    company: "KOLs and Peers Analytics · Mumbai", title: "Senior Software Engineer", dates: "Sep 2018 — Nov 2020",
    summary: "Healthcare analytics and Key Opinion Leader (KOL) management systems.",
    cols: [
      { label: "2018 — 2020", title: "Healthcare analytics", pts: [
        "Microservices in <b>Python and Laravel</b> on AWS.",
        "Automated <b>ETL pipelines</b> with Google APIs and third-party datasets.",
        "D3.js network and geo maps; social analytics for healthcare."],
        tags: ["Python", "Laravel", "AWS", "D3.js"] },
      { label: "Outcome", title: "Engagement & delivery", pts: [
        "Lifted user engagement <b>30%</b>.",
        "Delivered in Scrum with a cross-functional team."],
        tags: ["ETL", "Scrum"] },
    ] },
];

const PROJECTS = [
  { title: "Financial AI Platform", cat: "Fintech · Document AI", focus: "Multi-agent document understanding, built 0→1 to production", ui: "doc", pal: 0,
    tagline: "Financial document analysis, built 0→1 from architecture through production.",
    body: ["An AI platform that reads and analyses financial documents. I designed it from the first architecture diagram to a production deployment."],
    pts: ["Multi-agent architecture integrating LangChain and Mistral OCR.", "Data pipelines with Apache Spark and vector databases, GDPR-aligned, with bias mitigation.", "Containerised with Docker for high-availability deployments.", "Mentored the team on LLMOps and standardised evaluation."],
    facts: { Role: "Architect & lead", Stage: "Jan 2025 — Present", Stack: "LangChain, Mistral OCR, Spark", Cloud: "Azure" } },
  { title: "Assessfy", cat: "EdTech · AI assessment", focus: "AI assessment with proctoring and auto-grading at 200,000+ concurrent users", ui: "dash", pal: 1,
    tagline: "AI-powered education and assessment platform.",
    body: ["Five years: first as senior engineer, then as engineering manager."],
    pts: ["Directed 12 engineers building on Llama 3.2 and ChatGPT; 15,000+ students.", "Scaled to 200,000+ concurrent users.", "AI proctoring: dual proctoring, face mapping, object detection.", "CI/CD that cut release cycles about 30%."],
    facts: { Role: "Engineering Manager", Stage: "2022 — 2025", Stack: "AWS, Azure Functions, Docker", Scale: "200,000+ concurrent" } },
  { title: "Seagull Platform", cat: "HR tech · AI matching", focus: "AI profile matching and auto-scheduling for campus placement", ui: "kanban", pal: 2,
    tagline: "AI recruitment and placement platform on AWS.",
    body: ["A recruitment and placement platform universities use to place students faster."],
    pts: ["AI profile matching and auto-scheduling to cut time-to-hire.", "AI proctoring and job posting across 100+ universities.", "Built for data privacy and ethical AI."],
    facts: { Role: "Architect", Stage: "2025", Stack: "AWS, MySQL", Reach: "100+ universities" } },
  { title: "Meeting Pulse", cat: "Sales intelligence", focus: "Teams transcripts turned into account sentiment and health signals", ui: "chat", pal: 3,
    tagline: "Microsoft Teams transcripts turned into account health.",
    body: ["Designed at Neev to turn every customer call into something the account team can act on."],
    pts: ["Converts Teams transcripts into account-level sentiment and health signals.", "Surfaces actionable insights for the account owner."],
    facts: { Role: "Designer & lead", Stage: "Neev · 2025 —", Stack: "Python, FastAPI, LLM", Focus: "Customer insight" } },
  { title: "GTM Intelligence", cat: "GTM · Data quality", focus: "Sourcing, ICP scoring and a CRM sync you can trust", ui: "table", pal: 0,
    tagline: "Sourcing, ICP scoring and a CRM you can trust.",
    body: ["AI-assisted go-to-market workflows, from company sourcing to a clean Zoho CRM."],
    pts: ["Company sourcing, ICP scoring, enrichment governance and contact quality.", "Audited 983 leads and 6,603 contacts; 81 duplicate groups affecting 63 leads.", "Record-ID upserts, duplicate prevention and failure-path reporting."],
    facts: { Role: "Lead", Stage: "Neev · 2025 —", Stack: "Python, Zoho CRM, LLM", Focus: "Reliable sync" } },
  { title: "Estimating & BIM Data", cat: "ConstructionTech", focus: "Traceable quantities from report totals back to model elements", ui: "chart", pal: 1,
    tagline: "Traceable quantities from the report back to the model.",
    body: ["Construction estimating and BIM/Revit data workflows, on a governed Microsoft Fabric platform."],
    pts: ["Persistent element identity and model-version comparison.", "Traceability from reported totals to source elements.", "Fabric Bronze / Silver / Gold layers to stop repeated full processing."],
    facts: { Role: "Lead", Stage: "Neev · 2025 —", Stack: "Revit data, Fabric, Power BI", Focus: "Governed quantities" } },
  { title: "AI Platform for PE Firms", cat: "Private equity · RAG", focus: "Investor-relations answers, each with its source", ui: "doc", pal: 2, client: true,
    tagline: "Answers for investor relations, each with its source.",
    body: ["Built end to end as independent client work. It is a live product today.", "An early version let the team check every answer by hand, which is why citations became non-negotiable."],
    pts: ["Document ingestion and retrieval that cites its source.", "Fund-aware analysis and AI-drafted DDQ responses.", "CRM and portfolio connectors; cloud, private cloud or on-prem."],
    facts: { Role: "Built end to end", Stage: "Live", Client: "Anonymised", Stack: "RAG, vector search, LLMs" } },
  { title: "Legacy to Modern ERP", cat: "Modernisation", focus: "Old business software migrated without losing a number", ui: "table", pal: 3, client: true,
    tagline: "Old business software moved without losing a number.",
    body: ["The migration finished without a single error. A test month-end report still showed mismatched totals, so we reconciled until it didn't."],
    pts: ["Data cleaning and migration.", "Workflows rebuilt for the new ERP.", "Reconciliation against month-end reporting."],
    facts: { Role: "Delivery lead", Stage: "Delivered", Client: "Anonymised", Focus: "Migration" } },
  { title: "Secure Database Rebuild", cat: "Data & security", focus: "A core database redesigned and deployed into a locked-down environment", ui: "dash", pal: 0, client: true,
    tagline: "A core database, redesigned and locked down.",
    body: ["On the first full restore the backups didn't come back cleanly. We fixed that before calling it done."],
    pts: ["Redesigned schema and data migration.", "Deployed into a locked-down environment.", "Access control, encryption, backups and monitoring."],
    facts: { Role: "Delivery lead", Stage: "Delivered", Client: "Anonymised", Focus: "Security" } },
  { title: "Doctor OS", cat: "Healthcare · Platform", focus: "Patient flow, clinical notes and claims with intake, care and revenue agents", ui: "kanban", pal: 1, client: true,
    tagline: "A clinic platform with intake, care and revenue AI agents.",
    body: ["One of four vertical platforms I built, alongside Hostipal (hospitals, ABDM/ABHA), Navis (maritime RFQs and crew certificates) and QuickFMS (facility management). All are shown on sample data."],
    pts: ["Patient flow, clinical notes and claims.", "Intake, care and revenue AI agents.", "Live demo on sample data."],
    facts: { Role: "Builder", Stage: "Live demo", Data: "Sample data only", Siblings: "Hostipal, Navis, QuickFMS" },
    link: { href: "https://doctor-os-ai.vercel.app", label: "Open the live demo" } },
];

const SKILLS = [
  ["Languages", [["Python", 1], ["TypeScript", 1], ["Node.js", 1], ["SQL", 0], ["Laravel", 1]]],
  ["LLMs & agents", [["LLM agents", 1], ["RAG", 1], ["Azure OpenAI", 1], ["LangChain", 1], ["Mistral OCR", 1], ["Llama 3.2", 1], ["Claude", 1], ["MCP", 1], ["LLMOps", 1]]],
  ["Data", [["Microsoft Fabric", 1], ["Power BI", 1], ["Apache Spark", 1], ["Vector DBs", 1], ["ETL", 1], ["MySQL", 1], ["MongoDB", 1], ["D3.js", 1]]],
  ["Cloud & infra", [["AWS", 1], ["Azure", 1], ["Azure Functions", 1], ["Docker", 1], ["CI/CD", 1]]],
  ["Backend & web", [["FastAPI", 1], ["React", 1], ["REST APIs", 1], ["Zoho CRM", 1]]],
  ["Leadership", [["Engineering management", 1], ["Stakeholder discovery", 0], ["Sprint planning", 1], ["Release ownership", 1], ["Mentoring", 1]]],
  ["AI dev tools", [["Claude Code", 1], ["Cursor", 1], ["GitHub Copilot", 1], ["Replit Agent", 0]]],
];

const PRINCIPLES = [
  { title: "Start with the problem, not the model.",
    body: "Before any architecture, I sit with the people doing the work and audit the data they actually have. At Neev that meant auditing 983 leads and 6,603 contacts before writing a single CRM sync rule, and turning what I found into acceptance criteria.",
    tags: "Discovery · Data audit · Acceptance criteria" },
  { title: "Test the failure paths.",
    body: "Demos test the happy path. I test duplicates, partial syncs, bad restores and month-end totals that don't match, because that is where production systems break. One migration finished with zero errors and still produced the wrong totals.",
    tags: "Idempotency · Restore drills · Reconciliation" },
  { title: "Own the release, then keep going.",
    body: "Shipping is the middle of the job. I own CI/CD, release readiness and production validation, and I mentor the team so the system outlives my involvement. At Assessfy that cut release cycles about 30%.",
    tags: "CI/CD · LLMOps · Mentoring" },
];

/* ---------------- Colour palettes (one per project) ---------------- */
const PALS = [
  { name: "sage",   bg: "#b9c99a", fg: "#24301c", a: "#f1f5e8", b: "#7f9a5a" },
  { name: "clay",   bg: "#e6b896", fg: "#4a2414", a: "#fbefe6", b: "#c0714a" },
  { name: "ocean",  bg: "#a9c6dd", fg: "#14324a", a: "#ecf3f9", b: "#4f80a8" },
  { name: "lilac",  bg: "#cbc0ea", fg: "#2b2246", a: "#f3f0fb", b: "#8a77c4" },
  { name: "butter", bg: "#ecd88c", fg: "#3d3310", a: "#fcf7e2", b: "#b89a2e" },
  { name: "rose",   bg: "#eaaeb0", fg: "#4a1c22", a: "#fcefef", b: "#c56470" },
];

/* ---------------- Case-study details ---------------- */
const CASES = [
  { slug: "financial-ai-platform",
    problem: "Financial documents had to be read, checked and analysed at scale, inside GDPR limits.",
    part: "I designed the architecture and led the build, from the first diagram to production.",
    result: "A production multi-agent platform, containerised for high availability, with standardised LLMOps evaluation." },
  { slug: "assessfy",
    problem: "Run fair online assessments for very large cohorts, with proctoring and grading people can trust.",
    part: "Senior engineer first, then engineering manager directing 12 engineers.",
    result: "Scaled to 200,000+ concurrent users, 15,000+ students on the AI product, and release cycles about 30% shorter.",
    nums: [["200,000+", "concurrent users at peak"], ["15,000+", "students on the AI product"], ["12", "engineers directed"], ["~30%", "shorter release cycles via CI/CD"]] },
  { slug: "seagull-platform",
    problem: "Universities needed to place students faster, across many recruiters and interview schedules.",
    part: "I architected the AWS platform and its AI matching.",
    result: "Profile matching, auto-scheduling and proctoring, used across 100+ universities.",
    nums: [["100+", "universities"], ["AWS", "MySQL, AI matching"]] },
  { slug: "meeting-pulse",
    problem: "What customers say on calls rarely reaches the account record.",
    part: "I designed the pipeline from Teams transcript to account signal.",
    result: "Account-level sentiment and health signals the account owner can act on." },
  { slug: "gtm-intelligence",
    problem: "A CRM full of duplicates breaks every workflow that depends on it.",
    part: "I audited the data, wrote the rules, then built the sync.",
    result: "Record-ID upserts, duplicate prevention, bulk processing and failure-path reporting.",
    nums: [["983", "leads audited"], ["6,603", "contacts audited"], ["81", "duplicate groups found"], ["63", "leads affected"]] },
  { slug: "estimating-bim-data",
    problem: "Reported quantities couldn't be traced back to the model elements behind them.",
    part: "I led the data workflow and the Microsoft Fabric platform design.",
    result: "Totals trace to source elements, and Bronze / Silver / Gold layers stop repeated full processing." },
  { slug: "ai-platform-for-pe-firms",
    problem: "Investor-relations answers are only useful if every claim can be checked.",
    part: "I built it end to end as independent client work.",
    result: "A live product with cited retrieval, fund-aware analysis and AI-drafted DDQ responses." },
  { slug: "legacy-to-modern-erp",
    problem: "Business-critical data had to leave old software without a number going missing.",
    part: "I led delivery: cleaning, migration and the workflow rebuild.",
    result: "Migrated cleanly, then reconciled until month-end totals matched." },
  { slug: "secure-database-rebuild",
    problem: "A core database needed a new design and a locked-down home.",
    part: "I led delivery from schema to deployment.",
    result: "Redesigned, migrated and secured, with restores tested until they came back clean." },
  { slug: "doctor-os",
    problem: "Clinics run patient flow, notes and claims in separate tools.",
    part: "I built the platform and its intake, care and revenue agents.",
    result: "A live demo on sample data, one of four vertical platforms." },
];
PROJECTS.forEach((p, i) => Object.assign(p, CASES[i], { pal: i % PALS.length }));
ROLES.forEach((r, i) => r.pal = [0, 2, 1, 3, 4][i % 5]);

function mock(kind, p, seed) {
  const P = PALS[p]; let r = seed * 13 + 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  let s = `<rect width="240" height="180" fill="${P.a}"/><rect width="240" height="18" fill="${P.fg}"/><circle cx="9" cy="9" r="2.5" fill="${P.a}"/><circle cx="17" cy="9" r="2.5" fill="${P.b}"/><rect x="30" y="6" width="60" height="6" rx="3" fill="${P.b}"/>`;
  if (kind === "dash") {
    s += `<rect x="0" y="18" width="46" height="162" fill="${P.bg}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="8" y="${30 + i * 16}" width="30" height="5" rx="2" fill="${i ? P.b : P.fg}"/>`).join("");
    s += [0, 1, 2].map(i => `<rect x="${56 + i * 60}" y="28" width="52" height="34" rx="4" fill="${P.bg}"/><rect x="${62 + i * 60}" y="36" width="22" height="9" fill="${P.fg}"/>`).join("");
    s += `<rect x="56" y="72" width="172" height="96" rx="4" fill="${P.bg}"/>` + Array.from({ length: 12 }, (_, i) => { const h = 20 + rnd() * 60; return `<rect x="${64 + i * 13.5}" y="${160 - h}" width="8" height="${h}" fill="${i === 8 ? P.fg : P.b}"/>`; }).join("");
  } else if (kind === "doc") {
    s += `<rect x="14" y="28" width="104" height="140" rx="3" fill="#fff" stroke="${P.b}"/>` + Array.from({ length: 11 }, (_, i) => `<rect x="24" y="${40 + i * 11}" width="${40 + rnd() * 44}" height="4" fill="${i === 5 ? P.fg : P.b}"/>`).join("");
    s += `<rect x="128" y="28" width="98" height="64" rx="4" fill="${P.bg}"/><rect x="136" y="38" width="70" height="5" fill="${P.fg}"/><rect x="136" y="50" width="80" height="4" fill="${P.b}"/><rect x="136" y="60" width="62" height="4" fill="${P.b}"/><rect x="136" y="74" width="34" height="11" rx="5" fill="${P.fg}"/>`;
    s += `<rect x="128" y="100" width="98" height="68" rx="4" fill="${P.bg}"/>` + [0, 1, 2].map(i => `<rect x="136" y="${110 + i * 18}" width="82" height="10" rx="5" fill="${P.a}"/>`).join("");
  } else if (kind === "kanban") {
    s += [0, 1, 2].map(c => `<rect x="${12 + c * 76}" y="28" width="68" height="142" rx="4" fill="${P.bg}"/><rect x="${18 + c * 76}" y="34" width="30" height="5" fill="${P.fg}"/>` + Array.from({ length: 2 + c % 2 + (c === 0) }, (_, i) => `<rect x="${18 + c * 76}" y="${46 + i * 30}" width="56" height="24" rx="3" fill="${P.a}"/><rect x="${23 + c * 76}" y="${52 + i * 30}" width="${20 + rnd() * 26}" height="4" fill="${P.b}"/>`).join("")).join("");
  } else if (kind === "chat") {
    s += `<rect x="0" y="18" width="70" height="162" fill="${P.bg}"/>` + [0, 1, 2, 3].map(i => `<circle cx="14" cy="${36 + i * 24}" r="6" fill="${P.b}"/><rect x="24" y="${33 + i * 24}" width="38" height="5" fill="${i ? P.b : P.fg}"/>`).join("");
    let d = "M80 120"; for (let x = 80; x <= 230; x += 5) d += ` L${x} ${120 - Math.sin(x / 14) * 16 - rnd() * 8}`;
    s += `<path d="${d}" fill="none" stroke="${P.fg}" stroke-width="2"/><rect x="80" y="30" width="80" height="14" rx="7" fill="${P.bg}"/><rect x="130" y="52" width="96" height="14" rx="7" fill="${P.fg}"/><rect x="80" y="142" width="146" height="24" rx="4" fill="${P.bg}"/>`;
  } else if (kind === "table") {
    s += `<rect x="12" y="28" width="216" height="14" fill="${P.bg}"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="12" y="${46 + i * 15}" width="216" height="1" fill="${P.b}"/>` + [0, 1, 2, 3].map(c => `<rect x="${18 + c * 54}" y="${50 + i * 15}" width="${14 + rnd() * 26}" height="4" fill="${c === 3 && i % 3 === 0 ? P.fg : P.b}"/>`).join("")).join("");
  } else if (kind === "chart") {
    s += `<rect x="12" y="28" width="140" height="140" rx="4" fill="${P.bg}"/>`;
    [0, 1, 2].forEach(i => { const y = 50 + i * 40; s += `<path d="M30 ${y + 14} L82 ${y} L134 ${y + 14} L82 ${y + 28} Z" fill="${i === 0 ? P.fg : "none"}" stroke="${P.fg}"/>`; });
    s += `<rect x="160" y="28" width="68" height="140" rx="4" fill="${P.bg}"/>` + [0, 1, 2, 3, 4, 5].map(i => `<rect x="166" y="${38 + i * 20}" width="${20 + rnd() * 34}" height="6" fill="${i === 1 ? P.fg : P.b}"/>`).join("");
  }
  return `<svg viewBox="0 0 240 180">${s}</svg>`;
}


globalThis.PORTFOLIO = { LINKEDIN, CONTACT_EMAIL, CAPABILITIES, ROLES, PROJECTS, SKILLS, PRINCIPLES, PALS, mock };
