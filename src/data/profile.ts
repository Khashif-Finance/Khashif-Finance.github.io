export interface ProfileLinks {
  email: string;
  linkedin: string;
  greensialkot: string;
  ssrnPreprint: string;
  github: string;
  orcid: string;
  googleScholar: string;
  ssrnAuthor: string;
  x: string;
  instagram: string;
  facebook: string;
}

export type IconKey =
  | 'scholar'
  | 'ssrn'
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'globe'
  | 'instagram'
  | 'facebook';

export interface LinkBadge {
  label: string;
  url: string;
  icon: IconKey;
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  highlights: string[];
  coursework: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  division?: string;
  location: string;
  period: string;
  subRoles?: { title: string; period: string }[];
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  summary: string;
}

export interface WorkInProgressItem {
  title: string;
  status: string;
  year: string;
  framework: string;
  dataSources: string[];
  summary: string;
}

export interface OpenSourceProject {
  name: string;
  repoUrl: string;
  stack: string[];
  tagline: string;
  summary: string;
}

export interface ExternalWritingItem {
  title: string;
  venue: string;
  type: string;
  year: string;
  readingTime?: string;
  summary: string;
  /** Replace with the direct LinkedIn post/article permalink anytime. */
  url: string;
}

export const siteMeta = {
  name: 'Khashif Sarfraz',
  initials: 'KS',
  domain: 'khashif.me',
  url: 'https://khashif.me',
  location: 'Sialkot, Pakistan',
  roleTitle: 'Empirical Finance Researcher & Commercial Banker',
  headline:
    'Researching how financial intermediation, institutional governance, and policy shape the low-carbon transition.',
  doctoralNotice:
    'Currently seeking funded PhD and research opportunities in Europe in financial economics, banking & credit allocation, sustainable & climate finance, environmental & energy economics, and applied econometrics.',
  shortBio:
    'I work at the intersection of commercial banking, sustainable finance, financial intermediation, and applied empirical economics.',
  aboutParagraphs: [
    'Professionally, I am a Relationship Manager – Commercial Assets at Habib Bank Limited (HBL), where I appraise corporate borrowers, evaluate debt-servicing capacity and capital-expenditure constraints, and manage working-capital and trade-finance portfolios under State Bank of Pakistan (SBP) prudential frameworks. Previously, I worked in Commercial & SME Banking at Faysal Bank Limited.',
    'Alongside commercial banking, my empirical research examines how financial systems, institutional conditions, eco-innovation, and environmental policy govern renewable-energy deployment and carbon trajectories across OECD and developing economies. My Master’s thesis at the University of Sialkot (Grade: A+) investigated green finance, governance, and digitalization across top emitting nations using panel econometric methods.',
    'I have taught undergraduate courses in Quantitative Business Methods and Financial Management, founded the open-access ESG and green-export hub Green Sialkot, build open-source market intelligence tools on GitHub, and completed the U.S. Department of State’s Young South Asian Leaders Initiative (YSALI) Fellowship in Washington, D.C. and Nebraska.',
  ],
};

export const links: ProfileLinks = {
  email: 'khashif.finance@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khashifsarfraz',
  greensialkot: 'https://greensialkot.com/',
  ssrnPreprint: 'https://doi.org/10.2139/ssrn.7181198',
  github: 'https://github.com/Khashif-Finance',
  orcid: '',
  googleScholar: 'https://scholar.google.com/citations?user=dY07m2MAAAAJ&hl=en',
  ssrnAuthor: 'https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12511868',
  x: '',
  instagram: 'https://www.instagram.com/khashif.sarfraz',
  facebook: 'https://www.facebook.com/profile.php?id=61584812147326',
};

export function getAcademicProfileLinks(): LinkBadge[] {
  return [
    { label: 'Google Scholar', url: links.googleScholar, icon: 'scholar' as const },
    { label: 'SSRN', url: links.ssrnAuthor, icon: 'ssrn' as const },
    { label: 'GitHub', url: links.github, icon: 'github' as const },
    { label: 'LinkedIn', url: links.linkedin, icon: 'linkedin' as const },
    { label: 'Email', url: `mailto:${links.email}`, icon: 'mail' as const },
  ].filter((item) => item.url.trim().length > 0);
}

export function getSocialLinks(): LinkBadge[] {
  return [
    { label: 'Instagram', url: links.instagram, icon: 'instagram' as const },
    { label: 'Facebook', url: links.facebook, icon: 'facebook' as const },
  ].filter((item) => item.url.trim().length > 0);
}

export function getOptionalAcademicLinks() {
  return [
    { label: 'ORCID', url: links.orcid },
    { label: 'X / Twitter', url: links.x },
  ].filter((item) => item.url.trim().length > 0);
}

export const editorialHighlights = [
  { value: '3 Working Papers', label: 'SSRN & OECD/Developing Panels' },
  { value: '2+ Years', label: 'Commercial & SME Credit Underwriting' },
  { value: 'YSALI Fellow', label: 'U.S. Dept. of State (2026)' },
  { value: '3 Projects', label: 'Green Sialkot & Open-Source Finance' },
];

export const researchInterests: ResearchInterest[] = [
  {
    title: 'Financial Economics',
    description:
      'Asset pricing, tail connectedness across energy and equity markets, and capital allocation under macro-financial uncertainty.',
  },
  {
    title: 'Banking & Credit Allocation',
    description:
      'Corporate underwriting, Export Finance Schemes, Letters of Credit, collateral constraints, and liquidity management in emerging-market banking.',
  },
  {
    title: 'Sustainable & Climate Finance',
    description:
      'Green credit allocation, Pakistan Green Taxonomy alignment, transition financing mechanisms, and decarbonization investment.',
  },
  {
    title: 'Applied Panel Econometrics',
    description:
      'Dynamic heterogeneous panel estimators (CS-ARDL, PMG-ARDL, AMG, CCEMG, DCCE-MG), cointegration testing, and bootstrap panel causality.',
  },
  {
    title: 'Environmental & Energy Economics',
    description:
      'Macroeconomic determinants of renewable-energy deployment, clean-grid finance, and industrial emissions trajectories.',
  },
  {
    title: 'Financial Regulation & Governance',
    description:
      'How institutional quality, SBP prudential frameworks, environmental policy, and open-banking regulation shape financial intermediation.',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'MS in Business Administration',
    institution: 'University of Sialkot',
    location: 'Pakistan',
    period: '2024 – 2026',
    cgpa: '3.70 / 4.00',
    highlights: [
      'Master’s Thesis: The Role of Green Finance, Governance, and Digitalization in Achieving Carbon Neutrality among Top Emitting Nations (Grade: A+).',
      'Supervisor: Dr. Shamim Akhtar.',
    ],
    coursework: [
      'Advanced International Finance (A+)',
      'Inferential Statistics (A)',
      'Advanced Research Methodology (A)',
      'Econometrics (B+)',
    ],
  },
  {
    degree: 'Bachelor of Business Administration (Hons.) – Finance',
    institution: 'University of Gujrat (Government Murray College, Sialkot)',
    location: 'Pakistan',
    period: '2019 – 2023',
    cgpa: '3.34 / 4.00',
    highlights: [
      'Core concentration in corporate finance, financial institutions, and quantitative business analysis.',
    ],
    coursework: [
      'Corporate Finance',
      'International Finance',
      'Financial Markets & Institutions',
      'Securities Analysis & Portfolio Management',
      'Risk Management',
      'Microeconomics',
      'Macroeconomics',
      'Business Mathematics',
      'Business Statistics',
    ],
  },
];

export const bankingExperience: ExperienceItem[] = [
  {
    role: 'Relationship Manager – Commercial Assets',
    organization: 'Habib Bank Limited (HBL)',
    division: 'Corporate, Commercial & Investment Banking',
    location: 'Sialkot, Pakistan',
    period: 'Sep 2026 – Present',
    bullets: [
      'Conduct financial statement, cash-flow, and industry risk appraisals for commercial corporate borrowers to evaluate debt-servicing capacity, capital-expenditure constraints, and credit structure.',
      'Manage working-capital and trade-finance portfolios under State Bank of Pakistan (SBP) prudential frameworks, translating quantitative financial indicators and regulatory exposures into formal credit memorandums for risk committees.',
    ],
  },
  {
    role: 'Relationship Associate – Commercial Banking',
    organization: 'Faysal Bank Limited',
    location: 'Sialkot, Pakistan',
    period: 'Aug 2024 – Sep 2026',
    subRoles: [
      { title: 'Relationship Associate – Commercial', period: 'Jan 2026 – Sep 2026' },
      { title: 'Relationship Associate – CBSME', period: 'Aug 2024 – Jan 2026' },
    ],
    bullets: [
      'Performed credit risk analysis and portfolio monitoring for export-oriented manufacturing firms, structuring working-capital facilities, Export Finance Schemes, Letters of Credit, and Bank Guarantees.',
      'Managed a strategic 30% allocation of the unit’s portfolio, contributing to 173% year-over-year (YoY) growth in asset size during 2024–2025 while transitioning to larger-ticket corporate clients.',
      'Developed applied insight into SME and corporate financing frictions, collateral constraints, and liquidity management in an emerging-market banking system.',
    ],
  },
];

export const teachingExperience: ExperienceItem[] = [
  {
    role: 'Visiting Lecturer in Finance',
    organization: 'Government Murray Graduate College',
    location: 'Sialkot, Pakistan',
    period: 'Feb 2024 – Jul 2024',
    bullets: [
      'Taught undergraduate courses in Quantitative Business Methods and Financial Management, including lecture delivery, problem sets, and assessments.',
      'Supervised undergraduate empirical projects in research design, secondary-data preparation, econometric modeling, and interpretation.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Econometric Methods',
    summary:
      'Dynamic heterogeneous panel models (CS-ARDL, PMG-ARDL, MG, AMG, CCEMG, DCCE-MG, FMOLS); interaction and moderation modeling; cross-sectional dependence, slope heterogeneity, second-generation unit-root (CADF/CIPS), cointegration (Westerlund, Pedroni), and bootstrap panel causality.',
    items: [
      'CS-ARDL',
      'PMG-ARDL',
      'MG / AMG / CCEMG',
      'DCCE-MG',
      'FMOLS',
      'Moderation Modeling',
      'CADF / CIPS',
      'Westerlund & Pedroni',
      'Bootstrap Panel Causality',
    ],
  },
  {
    category: 'Statistical Software',
    summary: 'R, Stata, Python, EViews, SPSS, Excel (financial modeling).',
    items: ['R', 'Stata', 'Python', 'EViews', 'SPSS', 'Excel (Financial Modeling)'],
  },
  {
    category: 'Data & Workflow',
    summary: 'Macroeconomic panel construction (WDI, IMF, OECD.Stat, WGI, WUI), Git, LaTeX, Zotero.',
    items: ['WDI', 'IMF', 'OECD.Stat', 'WGI', 'WUI', 'Git', 'LaTeX', 'Zotero'],
  },
];

export const workInProgress: WorkInProgressItem[] = [
  {
    title: 'AI, Energy Markets, and Utility Asset Pricing: Tail Connectedness and Clean-Grid Finance',
    status: 'Work in Progress · Data Pipeline & Empirical Design',
    year: '2026',
    framework: 'Quantile Vector Autoregression (QVAR) & Asset-Pricing Panel',
    dataSources: ['EIA Wholesale Power Hubs', 'SEC EDGAR', 'FRED Macro', 'Fama–French 5 + Momentum'],
    summary:
      'Constructing a harmonized multi-source empirical dataset linking daily equity returns across 72 tickers, wholesale electricity hub prices, macro-financial series, and SEC EDGAR firm fundamentals to study tail risk connectedness and clean-grid financing.',
  },
];

export const fellowshipsAndQualifications = [
  {
    title: 'Young South Asian Leaders Initiative (YSALI) Fellow',
    issuer: 'U.S. Department of State',
    date: 'May 2026',
    details:
      'Fully funded leadership and policy exchange in Washington, D.C., and Nebraska focused on economic policy, sustainability, and institutional governance.',
  },
  {
    title: 'Junior Associateship of IBP (JAIBP), Stage I',
    issuer: 'National Institute of Banking and Finance (NIBAF)',
    date: 'Feb 2025',
    details: 'Professional banking qualification covering credit, risk, and regulatory fundamentals.',
  },
];

export const languages = [
  {
    language: 'English',
    proficiency:
      'CEFR C1 · Full professional proficiency — IELTS Academic 7.0 (L: 7.5, R: 7.0, S: 7.0, W: 6.5)',
  },
  {
    language: 'German',
    proficiency: 'CEFR A1 · Elementary proficiency',
  },
  {
    language: 'Urdu / Punjabi',
    proficiency: 'Native',
  },
];

export const appliedProjects = [
  {
    name: 'Green Sialkot (Sialkot Eco-Innovate)',
    url: 'https://greensialkot.com/',
    displayUrl: 'greensialkot.com',
    role: 'Founder & Project Lead',
    period: 'Jul 2026 – Present',
    status: 'Independent Non-Profit Open-Access ESG & Green Export Hub',
    summary:
      'An open-access ESG, circular economy, and green-export readiness platform tailored for Sialkot’s export manufacturing SMEs—offering interactive ESG scorecards, Pakistan Green Taxonomy screeners, Green Trade Finance modules, and operational carbon guidance.',
    context:
      'Sialkot’s primary export clusters face tightening international trade compliance (EU CBAM, EU REACH, Punjab EPA NEQS) alongside rising energy and credit costs. Green Sialkot bridges empirical sustainable finance with actionable industrial workflows so SMEs can strengthen commercial and Islamic green financing readiness.',
    targetSectors: [
      'Sports Goods & Activewear',
      'Surgical & Dental Instruments',
      'Leather Garments, Gloves & Tanneries',
    ],
    pillars: [
      {
        title: 'Circular Manufacturing & Waste-to-Value',
        detail:
          'Material recovery playbooks for steel swarf, TPU/EVA foam trimmings, and leather scraps.',
      },
      {
        title: 'Chemical & Closed-Water Compliance',
        detail:
          'Water-based adhesive transitions, effluent reuse, and EU REACH / Punjab EPA NEQS alignment.',
      },
      {
        title: 'Clean Energy & Scope 1/2 Efficiency',
        detail:
          'Rooftop solar PV adoption, IE3/IE4 high-efficiency motors, and variable frequency drives (VFDs).',
      },
      {
        title: 'Pakistan Green Taxonomy & Trade Finance',
        detail:
          'Interactive ESG scorecards, taxonomy screeners, and Green Trade Finance training modules without login barriers.',
      },
    ],
    focusAreas: [
      'Pakistan Green Taxonomy',
      'EU CBAM & REACH Readiness',
      'ESG Scorecards',
      'Green Trade Finance',
      'Scope 1 & 2 Decarbonization',
    ],
  },
];

export const openSourceProjects: OpenSourceProject[] = [
  {
    name: 'OpenKhazana',
    repoUrl: 'https://github.com/Khashif-Finance/OpenKhazana',
    stack: ['Python', 'PSX Market Data', 'SECP FMRs', 'Portfolio Analytics'],
    tagline: 'Open-Source Market Intelligence Terminal & Portfolio Tracker',
    summary:
      'Python-based market intelligence terminal and portfolio tracker covering Pakistan Stock Exchange (PSX) equities, Pakistani mutual funds (SECP FMRs), daily-dividend funds, forex, gold, crypto, and integrated FBR tax tracking utilities.',
  },
  {
    name: 'PSX Stock Prices WordPress Plugin',
    repoUrl: 'https://github.com/Khashif-Finance/PSX-Stock-Prices-WordPress-Plugin',
    stack: ['PHP 8.0+', 'WordPress', 'Inline SVG Sparklines', 'OpenKhazana API'],
    tagline: 'Lightweight Pakistan Stock Exchange Market Widget & Ticker',
    summary:
      'Responsive WordPress plugin displaying live or delayed PSX stock prices, quote cards, market indices (KSE-100, KMI-30, KSE-30, ALLSHR, KMIALLSHR), scrolling ticker tapes, and pure inline SVG sparklines with OpenKhazana API and cloud-host fallbacks.',
  },
];

export const externalWriting: ExternalWritingItem[] = [
  {
    title: 'A Reflection on the YSALI Experience: A Complete Story of Me in the USA',
    venue: 'LinkedIn Article',
    type: 'Fellowship Essay',
    year: '2026',
    readingTime: '12 min read',
    summary:
      'Reflections on participating in the U.S. Department of State’s Young South Asian Leaders Initiative across Washington, D.C. and Nebraska—examining institutional governance, entrepreneurship, and policy exchange.',
    url: 'https://www.linkedin.com/in/khashifsarfraz/recent-activity/articles/',
  },
  {
    title: 'Commentary on the State Bank of Pakistan’s Draft Open Banking Regulations 2026',
    venue: 'LinkedIn Post',
    type: 'Policy & Banking Note',
    year: '2026',
    summary:
      'Analysis of the State Bank of Pakistan’s Draft Open Banking Regulations 2026 and their implications for credit scoring, API-based KYC, recurring payments, and digital financial infrastructure.',
    url: 'https://www.linkedin.com/in/khashifsarfraz/recent-activity/all/',
  },
];
