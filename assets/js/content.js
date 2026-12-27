/* ==========================================================================
   content.js - EVERY piece of text on the site lives here.
   Edit this file only; never touch main.js to change wording.
   Set  draft: false  once Sri Saye has approved the copy.
   ========================================================================== */

window.CONTENT = {

  draft: false,

  /* ── Identity ───────────────────────────────────────────────────────── */
  name:   "Sri Saye Magesh N",
  kicker: "� Patience � Perseverance � Dedication",
  role:   "� Strong Finance Background � Consulting and Finance Major � Risk & Compliance",
  roleShort: "Finance · Strategy · Risk",   // short form used in the nav lockup
  blurb:  "MBA candidate with experience across Corporate Banking Operations, Transaction Filtering, Taxation, and Financial Auditing, with strong exposure to high-volume, high-risk financial processes. Analytical and detail-oriented professional skilled in identifying process gaps, improving operational efficiency, and maintaining accuracy in risk-sensitive environments. Combines financial knowledge, problem-solving, and stakeholder management skills with a strong interest in Credit, Portfolio Management, and Investment Analysis.",
  resume: "assets/docs/resume_sri_saye_magesh_n.pdf",

  stats: [
    { value: "43",   label: "Months in practice" },
    { value: "40+",  label: "Audit clients run" },
    { value: "83%",  label: "Cycle time cut" },
    { value: "100+", label: "NCC cadets led" }
  ],

  /* ── 01 · About ─────────────────────────────────────────────────────── */
  about: {
    portrait: "assets/img/portrait.jpg",
    paragraphs: [
      "I work where compliance meets operations - finding the control that is failing, then fixing the process behind it.",
      "At NatWest I held a zero processing-error rate across two years of transaction monitoring, and identified a payment cut-off risk running through 2,000-3,000 transactions a day. The automated alert system I proposed cut daily violations by 70%. At M.R. Rajhshekar & Co I ran delivery for more than 40 annual audit clients and rebuilt the workflow behind them, cutting process cycle time by 83%.",
      "I am now in the 2026-27 MBA batch at Great Lakes Institute of Management, Chennai, applying that same structure to strategy problems - market entry, channel economics and capital allocation - through live case competitions.",
      "Away from the desk I served as Company Sergeant Major with the NCC at Ramakrishna Mission Vivekananda College, responsible for over 100 cadets, and was selected for the NCC Youth Exchange Programme to Singapore. Five Services Selection Boards so far, three conference-outs. I play table tennis at state and district level and run long distance."
    ],
    tags: [
      "Risk & Controls",
      "Financial Analysis",
      "Process Optimisation",
      "Go-to-Market Strategy",
      "Structured Problem Solving"
    ],
    facts: [
      { label: "Based in",   value: "Chennai, Tamil Nadu" },
      { label: "Programme",  value: "MBA (PGPM), Great Lakes Chennai · Batch of 2026-27" },
      { label: "Experience", value: "43 months - audit, AML monitoring, corporate tax" },
      { label: "Open to",    value: "Consulting, strategy and finance roles" },
      { label: "Languages",  value: "English · Tamil · Hindi" }
    ]
  },

  /* ── 02 · Skills ────────────────────────────────────────────────────── */
  skills: [
    {
      group: "Core Competencies",
      items: [
        { name: "Risk mitigation & internal controls", level: 90 },
        { name: "Problem solving & structured thinking", level: 90 },
        { name: "Financial analysis & quant modelling", level: 85 },
        { name: "Cycle-time optimization", level: 85 },
        { name: "Client relationship management", level: 80 }
      ]
    },
    {
      group: "Tools & Software",
      items: [
        { name: "MS Office", level: 95 },
        { name: "Tally", level: 85 },
        { name: "Odoo ERP", level: 80 },
        { name: "Tableau", level: 75 },
        { name: "Bizagi Modular (Basics)", level: 65 }
      ]
    }
  ],

  /* ── 03 · Experience ────────────────────────────────────────────────── */
  experience: [
    {
      period:   "Oct 2024 - Mar 2026",
      role:     "Audit Assistant",
      org:      "M.R. Rajhshekar & Co",
      location: "Hosur, Tamilnadu",
      points: [
        "Executed tax and statutory audit engagements at 100% accuracy, keeping regulatory compliance clean across the portfolio.",
        "Ran standalone account management and delivery for more than 40 annual audit clients, holding on-time completion through peak season.",
        "Reviewed accounting and operational workflows for systemic bottlenecks, then rebuilt the process - cutting cycle time by 83%."
      ]
    },
    {
      period:   "Oct 2022 - Sep 2024",
      role:     "Customer Service & Operations Analyst",
      org:      "NatWest Digital Services India",
      location: "Chennai, Tamilnadu",
      points: [
        "Applied transaction monitoring frameworks to complex international flows, identifying and escalating high-risk anomalies across AML, global sanctions and fraud.",
        "Identified a critical payment cut-off risk in transaction filtering and proposed an automated visual alert system, cutting daily violations by 70% across 2,000-3,000 daily cut-off transactions.",
        "Led process improvements that strengthened system controls, saving 3-4 seconds per transaction and eight labour hours a day.",
        "Maintained a zero processing-error rate across the full two-year tenure."
      ]
    },
    {
      period:   "Jul 2022 - Oct 2022",
      role:     "Tax Analyst",
      org:      "EY Global Delivery Services India",
      location: "Bangalore, Karnataka",
      points: [
        "Managed UK corporate tax assessment processes against HMRC regulations and internal quality standards.",
        "Resolved client tax enquiries inside stringent service-level timelines, lifting client satisfaction above benchmark."
      ]
    }
  ],

  /* ── 04 · Projects ──────────────────────────────────────────────────── */
  projects: [
    {
      title:    "GlobalCraft Innovations - Go-to-Market Strategy",
      category: "Strategy",
      description: "A Renegotiate-Rebuild-Diversify roadmap for a premium stationery exporter trapped by a legacy US distributor. Hybrid channel architecture pairing distributor-led national retail with a rebuilt direct-to-retailer model: trade margin 70% → 60%, cash cycle 120 → 30 days, US dependency 60% → 52%, and +44% revenue on the same demand.",
      stack:    ["Channel economics", "Negotiation strategy", "Scenario analysis", "Working capital"],
      links:    [{ label: "Deck", url: "assets/docs/globalcraft_gtm_strategy.pdf" }]
    },
    {
      title:    "Nova Consumer - Winning the Next 100 Million",
      category: "Strategy",
      description: "Market-entry and growth strategy for Tier-2 and Tier-3 India in beauty and personal care, built on a primary consumer survey and on-ground retail research into channel preference, price sensitivity and local trust drivers. Market sizing, segmentation, unit economics and a five-year roadmap to ₹2,500-3,500 Cr revenue and 95-100M consumers. Cleared two rounds to the Pre-Finals of the Learnous Case Study Challenge, Season 7.",
      stack:    ["Consumer research", "Market sizing", "Unit economics", "Go-to-market"],
      links:    [{ label: "Deck", url: "assets/docs/nova_consumer_next_100_million.pdf" }]
    },
    {
      title:    "The Good Doll - Retail Expansion Strategy",
      category: "Strategy",
      description: "A capital-efficient offline growth strategy built as a Test-Prove-Scale roadmap rather than a store-count plan. Cities prioritised on purchasing power, retail presence, cultural fit and logistics; channels chosen on customer fit and scalability across curated retail partnerships, experiential tourism, premium school channels and D2C-offline integration - inside a phased ₹1 Cr investment plan.",
      stack:    ["Channel strategy", "City prioritisation", "Unit economics", "Retail"],
      links:    [{ label: "Deck", url: "assets/docs/the_good_doll_retail_expansion.pdf" }]
    },
    {
      title:    "Tata Steel vs JSW Steel - Cash Flow Analysis",
      category: "Finance",
      description: "A three-year comparative study of cash generation quality across FY2024-FY2026, covering operating cash flow, investing and financing activity, free cash flow, capital expenditure and closing cash. Assessed FCF conversion, OCF-to-capex efficiency and reinvestment intensity to judge which company can fund its own growth.",
      stack:    ["Cash flow analysis", "Ratio analysis", "Comparative benchmarking", "Excel"],
      links:    [{ label: "Model", url: "assets/docs/cfs_assignment_tata_jsw.xlsx" }]
    },
    {
      title:    "FinEase - AI Financial Analysis Agent",
      category: "AI & Product",
      description: "An AI tool, in development, that converts raw financial statements into structured analysis and generates industry-benchmarked insights and hypotheses.",
      stack:    ["AI agents", "Financial analysis", "Benchmarking"],
      links:    []
    },
    {
      title:    "Climate Resilience & Adaptive Strategies - Natham Kariyacheri, Chengalpattu",
      category: "Sustainability",
      description: "Led a 10-member team on a field-based sustainability initiative, engaging farmers and SHGs to drive climate-resilient agricultural practices, strengthen market linkages, and create livelihood opportunities. Acted as the SPOC between villagers and team members, overcoming language and communication barriers to build trust and drive active community participation. Promoted modern, water-efficient farming practices and awareness of drought-resilient crops, connecting climate adaptation with sustainable livelihoods. Built direct market linkages by identifying vendors and reducing intermediary dependence, improving farmer value capture while enabling SHG-led employment in sorting, packaging, and coordination.",
      stack:    ["Leadership & Team Management", "Stakeholder Management", "Market Linkages & Value Chain", "Sustainability & ESG"],
      links:    [{ label: "Images", url: "assets/img/projects/karma_yoga/index.html" }]
    },
    {
      title:    "DCF Reusable Model - Arvind Fashions Ltd.",
      category: "Finance",
      description: "Built a reusable Discounted Cash Flow (DCF) valuation model using Arvind Fashions Ltd. as the base case, integrating historical financials, operating assumptions, WACC, free cash flow projections, terminal value, and sensitivity analysis. Designed the model with structured assumptions and linked calculations, enabling it to be adapted efficiently for valuing other companies while maintaining consistency, flexibility, and analytical rigour.",
      stack:    ["DCF Valuation", "Financial Modelling", "WACC", "Sensitivity Analysis", "Excel"],
      links:    [{ label: "Model", url: "assets/docs/reusable_dcf_model.xlsx" }]
    },
    {
      title:    "DeepNav Smart - AI Energy Supply-Chain Resilience Platform",
      category: "AI & Product",
      description: "Developed an AI-driven energy supply-chain resilience platform for the ET Hackathon, focused on strengthening oil-import security through real-time tanker fleet intelligence, maritime corridor monitoring, and risk assessment. Built a decision-support solution to improve visibility into vessel movements, identify potential supply disruptions, and enable proactive responses to emerging logistical and geopolitical risks across critical energy corridors.",
      stack:    ["AI", "Supply Chain", "Risk Assessment", "Maritime Intelligence", "Geopolitical Analysis"],
      links:    [{ label: "Site", url: "https://deep-nav-smart.lovable.app/" }]
    },
    {
      title:    "PocketUPI - Offline UPI Payments",
      category: "Finance",
      description: "PocketUPI lets people pay by UPI ID or QR code even when the internet is down. Money is locked in an offline pocket in advance, each payment is digitally signed and sent from phone to phone, and the bank settles it once the payer reconnects. It also has live IFSC and PIN code lookups, a merchant payment queue and a hash-linked payment history. Built with React and TypeScript. The bank, Bluetooth and verification parts are simulated.",
      stack:    ["FinTech", "Offline Payments", "Digital Signatures", "UPI & Settlement", "React & TypeScript"],
      links:    [{ label: "Site", url: "https://srisayemagesh.github.io/pocketupi/" }]
    }
  ],

  /* ── 05 · Education & certifications ────────────────────────────────── */
  education: [
    {
      year:  "2026 - 2027",
      title: "MBA (PGPM)",
      org:   "Great Lakes Institute of Management, Chennai",
      note:  "CGPA 3.43 · Member, Food Committee 2026"
    },
    {
      year:  "2027",
      title: "MBA (Dual Degree)",
      org:   "University of Bordeaux, France",
      note:  ""
    },
    {
      year:  "2019 - 2022",
      title: "B.Com (Commerce)",
      org:   "Ramakrishna Mission Vivekananda College, Chennai",
      note:  "80.8% · Company Sergeant Major, NCC"
    },
    {
      year:  "2021",
      title: "CMA (Intermediate)",
      org:   "Institute of Cost Accountants of India",
      note:  "Cleared Foundation and Inter Group 1 in 1st attempt"
    },
    {
      year:  "2026",
      title: "Discounted Cash Flow Modelling",
      org:   "Coursera",
      note:  "Valuation and cash flow modelling certification."
    },
    {
      year:  "2019",
      title: "Diploma in Computer Application",
      org:   "Common Service Centre (CSC)",
      note:  "Foundational computing and office systems."
    }
  ],

  /* ── 06 · Achievements ──────────────────────────────────────────────── */
  achievements: [
    { figure: "1st",  title: "Mock SSB - Army",          note: "Placed first in the Services Selection Board mock interview conducted by DGV College, Chennai." },
    { figure: "3/5",  title: "SSB Conference-Outs",      note: "Three conference-outs across five Services Selection Boards attended to date." },
    { figure: "100+", title: "Cadets Commanded",         note: "Company Sergeant Major, NCC · Ramakrishna Mission Vivekananda College · 2021-22." },
    { figure: "YEP",  title: "Youth Exchange Programme", note: "Qualified for the NCC Youth Exchange Programme to Singapore, 2020." },
    { figure: "1st",   title: "Table Tennis",             note: "Won 1st in Intra and Inter company Table Tennis Tournament representing NatWest Group." },
    { figure: "State", title: "Table Tennis",             note: "Represented the district in state-level table tennis for 9 consecutive years and won various prizes in individual events." },
    { figure: "Won",   title: "Long Distance Running",    note: "Won prizes in long distance events, including participating and winning in various marathons." },
    { figure: "Prize", title: "Paper Presentation",      note: "Prize-winner, Digitisation of India · DG Vaishnav College, Chennai." }
  ],

  /* ── 07 · Off duty ──────────────────────────────────────────────────── */
  /* HOW TO ADD PHOTOS:
     1. Drop <name>.jpg and <name>_t.jpg into the correct subfolder in
        assets/img/gallery/<galleryFolder>/
     2. Tell Antigravity "add images for <strand label>" and it will scan
        the folder and append the entries below automatically.              */
  offDuty: {
    lede: "Five dimensions beyond the spreadsheet - defence, stage, sport, music, and a lens - that shaped how I lead, compete, and create.",
    strands: [
      {
        label: "Defence & NCC",
        galleryFolder: "defence_ncc",
        text: "Being the CSM of 105 Cadets in National Cadet Corps inducted me in Defence. This experience culminated into being selected for Singapore Youth Exchange Program 2020. Reaching till level 3 in Army SSB Conference after 5 attempts and winning DGV College's mock SSB organised by real colonels, has made sure my innate ability to Lead under pressure has been proved multiple times.",
        gallery: [
          { src: "img_1093", caption: "Defence & NCC" },
          { src: "ncc_cadets", caption: "Defence & NCC" },
          { src: "photo_1", caption: "Defence & NCC" },
          { src: "photo_2", caption: "Defence & NCC" },
          { src: "photo_3", caption: "Defence & NCC" },
          { src: "photo_4", caption: "Defence & NCC" },
          { src: "photo_5", caption: "Defence & NCC" },
          { src: "photo_6", caption: "Defence & NCC" },
          { src: "photo_7", caption: "Defence & NCC" },
          { src: "photo_8", caption: "Defence & NCC" },
          { src: "photo_9", caption: "Defence & NCC" },
          { src: "photo_10", caption: "Defence & NCC" },
          { src: "photo_11", caption: "Defence & NCC" }
        ]
      },
      {
        label: "Extracurricular",
        galleryFolder: "extracurricular",
        text: "Having been always an 'Yes Man' at school I have won more than 80 awards in diverse fields like elocution, acting, paintings, singing. Additionally being a President of annual drama club of my college provided ample exposure which helped in building creativity and adaptability and also made me curious learner throughout my life span.",
        gallery: [
          { src: "photo_1", caption: "Extracurricular" },
          { src: "photo_2", caption: "Extracurricular" },
          { src: "photo_3", caption: "Extracurricular" },
          { src: "photo_4", caption: "Extracurricular" }
        ]
      },
      {
        label: "Sports",
        galleryFolder: "sports",
        text: "I actively play multiple sports like badminton, Cycling and cricket to stay agile and team-oriented, but my core competitive drive lies in state-level Table Tennis and Long Distance Running. Table Tennis trained my split-second decision-making, while long-distance running taught me profound resilience. Beyond competition, prioritizing daily health and fitness is a non-negotiable that keeps my mind sharp under pressure. Whether on the pitch, the table, or the road, sports have hardwired me to outlast any challenge.",
        gallery: [
          { src: "photo_1", caption: "Sports" },
          { src: "photo_2", caption: "Sports" },
          { src: "photo_3", caption: "Sports" },
          { src: "photo_4", caption: "Sports" },
          { src: "photo_5", caption: "Sports" },
          { src: "photo_6", caption: "Sports" },
          { src: "photo_7", caption: "Sports" },
          { src: "photo_8", caption: "Sports" },
          { src: "photo_9", caption: "Sports" }
        ]
      },
      {
        label: "Music",
        galleryFolder: "music",
        text: "Learning music and playing violin for four years has taught me several things. One lesson is the importance of endless patience and refinement in mastering anything. Secondly, participating in the bhajan group of my school revealed the significance of individual voices blending perfectly to form a harmonious group. It gives me the required balance as music complements my rational mindset. Headed many bhajan sessions in school times.",
        gallery: []
      },
      {
        label: "Photography",
        galleryFolder: "photography",
        text: "For me photography means freezing the neglected aspects of the fast paced environment around me. As I tend to find patterns among complex numbers and financial statements, similarly through photography, I can create images that capture both movement and tranquillity within a single shot. In photography, there is no need for any words rather images convey everything.",
        gallery: [
          { src: "photo_1", caption: "Photography" },
          { src: "photo_2", caption: "Photography" },
          { src: "photo_3", caption: "Photography" },
          { src: "photo_4", caption: "Photography" },
          { src: "photo_5", caption: "Photography" },
          { src: "photo_6", caption: "Photography" },
          { src: "photo_7", caption: "Photography" },
          { src: "photo_8", caption: "Photography" },
          { src: "photo_9", caption: "Photography" },
          { src: "photo_10", caption: "Photography" },
          { src: "photo_11", caption: "Photography" },
          { src: "photo_12", caption: "Photography" }
        ]
      }
    ]
  },

  /* ── 08 · Contact ───────────────────────────────────────────────────── */
  contact: {
    lede:     "Open to consulting, strategy and finance roles, and to case competitions. Email is the fastest route.",
    email:    "srisayemageshn10@gmail.com",
    phone:    "+91 63790 42424",
    location: "Chennai, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/sri-saye-magesh-n-296395225",
    github:   "https://github.com/SriSayeMagesh"
  }
};
