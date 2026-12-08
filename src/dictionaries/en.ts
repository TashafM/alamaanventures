const en = {
  // SEO: titles <= ~60 chars incl. the " | Al Amaan Ventures" suffix, descriptions 120-160 chars.
  seo: {
    home: {
      title: "Company Formation in Saudi Arabia | Al Amaan Ventures",
      description:
        "Set up and grow your business in Saudi Arabia: MISA licensing, commercial registration, business consultancy and office leasing from one Riyadh team.",
    },
    about: {
      title: "About Our Riyadh Business Advisory",
      description:
        "Al Amaan Ventures is a Riyadh-based partner for investors in Saudi Arabia, bringing business consultancy, company formation and real estate under one roof.",
    },
    contact: {
      title: "Contact a Business Advisor in Riyadh",
      description:
        "Talk to a Riyadh business advisor on WhatsApp, phone or email. Free first consultation on company formation, MISA licensing and office leasing in KSA.",
    },
    services: {
      "business-consultancy": {
        title: "Business Consultancy in Saudi Arabia",
        description:
          "Market entry strategy, feasibility studies and ZATCA, GOSI and Saudization compliance advice for investors and companies doing business in Saudi Arabia.",
      },
      "company-formation": {
        title: "MISA License & Company Formation in KSA",
        description:
          "Set up your company in Saudi Arabia end to end: MISA investment license, commercial registration, ZATCA, GOSI and Qiwa registration, bank account and visas.",
      },
      "real-estate": {
        title: "Office & Real Estate Services in Riyadh",
        description:
          "Office, commercial and residential leasing, property investment advice and property management across Saudi Arabia, including Ejar lease registration.",
      },
    },
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    contact: "Contact",
    cta: "Book a consultation",
    menu: "Menu",
    close: "Close menu",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Business setup in Saudi Arabia",
    title: "Start, grow and invest in Saudi Arabia with confidence",
    subtitle:
      "From your first feasibility study to your commercial registration and your office keys, we handle every step so you can focus on building your business.",
    primary: "Talk to an advisor",
    secondary: "Explore our services",
  },
  trust: {
    title: "Government platforms we work with every day",
    items: ["MISA", "Ministry of Commerce", "ZATCA", "GOSI", "Qiwa", "Muqeem", "Ejar"],
  },
  // TODO: placeholder figures, replace with the client's real numbers before launch.
  stats: [
    { value: "500+", label: "Companies set up" },
    { value: "12+", label: "Years in the Kingdom" },
    { value: "30+", label: "Nationalities served" },
    { value: "3", label: "Services, one team" },
  ],
  servicesSection: {
    eyebrow: "What we do",
    title: "Three services. One trusted partner.",
    subtitle: "Everything you need to establish and expand a business in the Kingdom, delivered by one accountable team.",
    learnMore: "Learn more",
  },
  services: {
    "business-consultancy": {
      title: "Business Consultancy",
      short: "Market entry strategy, feasibility studies and regulatory guidance tailored to the Saudi market.",
      intro:
        "Entering or scaling in Saudi Arabia means navigating a fast-moving market and a changing regulatory landscape. Our consultants turn that complexity into a clear, actionable plan aligned with Vision 2030 opportunities.",
      offerings: [
        { title: "Market entry strategy", desc: "Sector analysis, competitor mapping and the right legal structure for your goals." },
        { title: "Feasibility studies & business plans", desc: "Bank- and investor-ready studies with realistic financial projections." },
        { title: "Regulatory & compliance advisory", desc: "Guidance on ZATCA, GOSI, Saudization (Nitaqat) and sector licensing." },
        { title: "Growth & operations advisory", desc: "Process, structure and expansion planning as your business matures." },
      ],
      process: [
        { title: "Discovery", desc: "We learn your goals, sector and timeline." },
        { title: "Analysis", desc: "We research the market and regulatory requirements." },
        { title: "Roadmap", desc: "You receive a clear plan with costs and milestones." },
        { title: "Execution support", desc: "We stay with you as the plan becomes reality." },
      ],
      faqs: [
        { q: "Do you work with businesses already operating in Saudi Arabia?", a: "Yes. We advise both new market entrants and established companies looking to restructure, comply or expand." },
        { q: "Can your feasibility studies be used for bank financing?", a: "Our studies are prepared to the standard expected by banks, funds and government programs." },
        { q: "Which sectors do you cover?", a: "We work across trading, services, construction, technology, hospitality and more. Ask us about your sector." },
      ],
    },
    "company-formation": {
      title: "Company Formation",
      short: "MISA licensing, commercial registration and every government registration your company needs to operate.",
      intro:
        "Setting up a company in Saudi Arabia involves several authorities and a precise sequence of steps. We manage the entire journey, from investment license to bank account, so you can start trading sooner.",
      offerings: [
        { title: "MISA investment license", desc: "Preparation and submission of your foreign investment license application." },
        { title: "Commercial Registration (CR)", desc: "Company name reservation, articles of association and CR issuance." },
        { title: "Post-registration setup", desc: "Chamber of Commerce, ZATCA (VAT/Zakat), GOSI, Qiwa and Muqeem registrations." },
        { title: "Bank account, visas & PRO", desc: "Corporate bank account opening, work visas, Iqama and ongoing government relations." },
      ],
      process: [
        { title: "Structure", desc: "We confirm the right entity type and activities." },
        { title: "Documents", desc: "We prepare, translate and attest your paperwork." },
        { title: "Licensing", desc: "We obtain your MISA license and commercial registration." },
        { title: "Go live", desc: "Registrations, bank account and visas, ready to operate." },
      ],
      faqs: [
        { q: "Can a foreign investor own 100% of a Saudi company?", a: "In most activities, yes. Under a MISA license many sectors allow full foreign ownership. We confirm eligibility for your specific activity." },
        { q: "How long does company formation take?", a: "Timelines depend on activity and document readiness. We give you a realistic schedule at the start and keep you updated throughout." },
        { q: "Do I need to be in Saudi Arabia during setup?", a: "Much of the process can be handled on your behalf through a power of attorney. We'll tell you exactly when your presence is required." },
      ],
    },
    "real-estate": {
      title: "Real Estate Services",
      short: "Office, commercial and residential property: finding, leasing, buying and managing it for you.",
      intro:
        "The right location matters for your licence, your team and your clients. We help companies and investors find, secure and manage property across the Kingdom, with transparent advice at every stage.",
      offerings: [
        { title: "Office & commercial leasing", desc: "Offices that meet licensing requirements, retail units and warehouses." },
        { title: "Residential leasing", desc: "Homes and serviced apartments for executives and relocating teams." },
        { title: "Property investment advisory", desc: "Acquisition guidance, due diligence and market insight for investors." },
        { title: "Property management", desc: "Tenant relations, maintenance coordination and rent collection." },
      ],
      process: [
        { title: "Brief", desc: "We understand your budget, location and requirements." },
        { title: "Shortlist", desc: "We present vetted options and arrange viewings." },
        { title: "Negotiate", desc: "We secure fair terms and review contracts." },
        { title: "Handover", desc: "We coordinate Ejar registration, fit-out and move-in." },
      ],
      faqs: [
        { q: "Can you find an office that satisfies my company's licensing needs?", a: "Yes. We shortlist properties that meet the requirements for your commercial registration and municipal licence." },
        { q: "Do you help with Ejar lease registration?", a: "We coordinate the Ejar registration for leases we arrange, so your contract is properly documented." },
        { q: "Do you work outside Riyadh?", a: "We support clients in major cities across the Kingdom. Tell us where you need to be." },
      ],
    },
  },
  why: {
    eyebrow: "Why Al Amaan",
    title: "Built on trust, focused on results",
    items: [
      { title: "Local expertise", desc: "Deep knowledge of Saudi regulations, authorities and business culture." },
      { title: "One accountable team", desc: "Consultancy, formation and real estate, coordinated by one point of contact." },
      { title: "Transparent pricing", desc: "Clear scope and fees agreed upfront. No surprises." },
      { title: "Bilingual service", desc: "We work fluently in Arabic and English, in documents and in meetings." },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From first call to open for business.",
    steps: [
      {
        title: "Consultation & structure",
        tags: ["Free consultation"],
      },
      {
        title: "Investment licence",
        tags: ["MISA"],
      },
      {
        title: "Commercial Registration",
        tags: ["Ministry of Commerce"],
      },
      {
        title: "Government registrations",
        tags: ["ZATCA", "GOSI", "Qiwa", "Chamber of Commerce"],
      },
      {
        title: "Office, bank & people",
        tags: ["Ejar", "Muqeem"],
      },
    ],
    finish: "Open for business",
  },
  cta: {
    title: "One message away from your Commercial Registration.",
    subtitle: "Pick what you need. WhatsApp opens with your message already written, and an advisor replies within one business day. The first consultation is on us.",
    whatsapp: "Chat on WhatsApp",
    advisor: "Al Amaan advisor",
    status: "Replies within one business day",
    greeting: "Ahlan! What are you planning to build in the Kingdom?",
    options: [
      { label: "Set up my company", message: "Hello Al Amaan Ventures, I'd like to set up a company in Saudi Arabia." },
      { label: "Find an office or property", message: "Hello Al Amaan Ventures, I'm looking for an office or property in Saudi Arabia." },
      { label: "Get a feasibility study", message: "Hello Al Amaan Ventures, I need a feasibility study / business advice for the Saudi market." },
      { label: "Something else", message: "Hello Al Amaan Ventures, I have a question about doing business in Saudi Arabia." },
    ],
    emailAlt: "Prefer email?",
  },
  servicePage: {
    offeringsTitle: "What's included",
    processTitle: "How it works",
    faqTitle: "Frequently asked questions",
    otherServices: "Other services",
  },
  about: {
    title: "A Saudi partner built on a single promise: safety.",
    subtitle: "We help investors and entrepreneurs enter, establish and grow in the Kingdom, with one accountable team from first idea to fully operational.",
    nameLabel: "The name",
    nameWord: "أمان",
    nameTranslit: "a·mān",
    nameType: "noun, Arabic",
    nameMeaning: "Safety; security; peace of mind.",
    storyTitle: "Why we exist",
    story: [
      "Doing business in a new market should not feel like a risk you take alone. We founded Al Amaan Ventures so investors arriving in Saudi Arabia, and Saudi entrepreneurs building at home, have a partner who makes every step clear and every commitment kept.",
      "As the Kingdom opens new sectors under Vision 2030, opportunity moves fast and regulations evolve. We bring consultancy, company formation and real estate together, so our clients deal with one team that sees the whole picture and answers for all of it.",
    ],
    glanceTitle: "At a glance",
    // TODO: replace bracketed values with the client's real details.
    glance: [
      { label: "Headquarters", value: "Riyadh, Kingdom of Saudi Arabia" },
      { label: "Commercial Registration", value: "[CR number]" },
      { label: "Established", value: "[Year]" },
      { label: "Working languages", value: "Arabic · English" },
      { label: "Practice areas", value: "Consultancy · Company formation · Real estate" },
      { label: "Coverage", value: "Major cities across the Kingdom" },
    ],
    missionTitle: "Mission",
    mission: "To make establishing and growing a business in Saudi Arabia simple, transparent and secure.",
    visionTitle: "Vision",
    vision: "To be the most trusted gateway for investors building their future in the Kingdom.",
    valuesTitle: "The principles we work by",
    values: [
      { title: "Integrity", desc: "Honest advice, even when it is not what you want to hear. If something will not work, we say so before you spend on it." },
      { title: "Clarity", desc: "Plain language, fixed fees and realistic timelines, agreed in writing before any work begins." },
      { title: "Commitment", desc: "One named advisor owns your file from start to finish, and is reachable when you need them." },
      { title: "Precision", desc: "Government files are unforgiving. We check every document twice so yours are accepted the first time." },
    ],
    teamTitle: "Leadership",
    teamSubtitle: "The people accountable for your file.",
    // TODO: real names, roles, bios. Photos are placeholders by design for now.
    team: [
      {
        name: "[Full name]",
        role: "Founder & Managing Director",
        bio: "[Two lines on background: years of experience in the Kingdom, sectors advised, previous roles.]",
        linkedin: "", // TODO: profile URL; the link is hidden while empty
      },
      {
        name: "[Full name]",
        role: "Partner, Company Formation & Real Estate",
        bio: "[Two lines on background: years of experience in the Kingdom, sectors advised, previous roles.]",
        linkedin: "",
      },
    ],
    v2030Label: "Vision 2030",
    v2030Title: "The Kingdom is opening. We help you move early, and move correctly.",
    v2030Body: "Saudi Arabia is transforming its economy at a pace few markets have seen. These are some of the sectors where our clients are building today.",
    sectors: ["Tourism & hospitality", "Technology", "Logistics", "Manufacturing", "Healthcare", "Entertainment", "Retail & e-commerce", "Real estate & construction"],
  },
  contact: {
    title: "Speak to an advisor, not a call centre.",
    subtitle: "Every enquiry is read and answered by a member of our advisory team, in Arabic or English, within one business day.",
    fastest: "Fastest",
    whatsappLabel: "WhatsApp",
    whatsappDesc: "Message an advisor directly",
    whatsappValue: "Start a chat",
    phoneLabel: "Phone",
    phoneDesc: "Sunday to Thursday, 9 AM – 6 PM",
    emailLabel: "Email",
    emailDesc: "For documents and detailed briefs",
    nextLabel: "What happens next",
    next: [
      { title: "We reply within one business day", desc: "An advisor reads your message and asks the questions that matter for your case." },
      { title: "Free consultation", desc: "A call, video meeting or visit to our Riyadh office. We outline your options, costs and timeline." },
      { title: "A written proposal", desc: "Fixed scope, fixed fee and a realistic schedule. You decide, with no obligation." },
    ],
    prepTitle: "Get a precise answer, faster",
    prepIntro: "Include these in your first message and we can usually give you a clear answer in our first reply.",
    prep: [
      "The business activity you plan to carry out",
      "Your nationality, or where your parent company is registered",
      "Whether you need an office, and in which city",
      "Your target timeline",
    ],
    prepButton: "Send my details on WhatsApp",
    prepMessage: "Hello Al Amaan Ventures. My business activity: ... / Nationality or parent company country: ... / Office needed (city): ... / Timeline: ...",
    officeLabel: "Visit us",
    officeTitle: "Our office",
    hoursTitle: "Working hours",
    hours: [
      { day: "Sunday – Thursday", time: "9:00 AM – 6:00 PM" },
      { day: "Friday – Saturday", time: "Closed" },
    ],
    appointment: "Office visits are by appointment.",
    map: "Get directions",
    waMessage: "Hello Al Amaan Ventures, I would like to book a consultation.",
    emailSubject: "Consultation enquiry",
  },
  footer: {
    tagline: "Business consultancy, company formation and real estate services in Saudi Arabia.",
    quickLinks: "Quick links",
    servicesTitle: "Services",
    contactTitle: "Get in touch",
    rights: "All rights reserved.",
  },
  notFound: { title: "Page not found", back: "Back to home" },
};

export type Dict = typeof en;
export default en;
