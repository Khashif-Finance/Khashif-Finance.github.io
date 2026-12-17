export interface ProfileLinks {
  email: string;
  linkedin: string;
  greensialkot: string;
  ssrnPreprint: string;
  /** Optional external academic profiles: populate any URL below to display it automatically across the site. */
  github: string;
  orcid: string;
  googleScholar: string;
  ssrnAuthor: string;
  x: string;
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
    'Currently seeking funded PhD and research opportunities in Europe in sustainable & climate finance, financial intermediation, corporate finance, environmental & energy economics, and applied empirical economics.',
  shortBio:
    'I work at the intersection of commercial banking, sustainable finance, financial intermediation, and applied empirical economics.',
  aboutParagraphs: [
    'Professionally, I am a Relationship Manager – Commercial Assets at Habib Bank Limited (HBL), where I appraise corporate borrowers, evaluate debt-servicing capacity and capital-expenditure constraints, and manage working-capital and trade-finance portfolios. Previously, I worked in Commercial & SME Banking at Faysal Bank Limited.',
    'Alongside commercial banking, my empirical research examines how financial systems, institutional conditions, eco-innovation, and environmental policy govern renewable-energy deployment and carbon trajectories across OECD and developing economies. My Master’s thesis at the University of Sialkot (Grade: A+) investigated green finance, governance, and digitalization across top emitting nations using panel econometric methods.',
    'I have taught undergraduate courses in Quantitative Business Methods and Financial Management, founded the sustainability prototype Green Sialkot for export-oriented SMEs, and completed the U.S. Department of State’s Young South Asian Leaders Initiative (YSALI) Fellowship in Washington, D.C. and Nebraska.',
  ],
};

export const links: ProfileLinks = {
  email: 'khashif.finance@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khashifsarfraz',
  greensialkot: 'https://greensialkot.com',
  ssrnPreprint: 'https://doi.org/10.2139/ssrn.7181198',
  // Optional profiles — add your full URLs here to enable them site-wide
  github: '',
  orcid: '',
  googleScholar: '',
  ssrnAuthor: '',
  x: '',
};

export function getOptionalAcademicLinks() {
  return [
    { label: 'GitHub', url: links.github },
    { label: 'ORCID', url: links.orcid },
    { label: 'Google Scholar', url: links.googleScholar },
    { label: 'SSRN Author', url: links.ssrnAuthor },
    { label: 'X / Twitter', url: links.x },
  ].filter((item) => item.url.trim().length > 0);
}

export const researchInterests: ResearchInterest[] = [
  {
    title: 'Sustainable & Climate Finance',
    description:
      'Green credit allocation, transition financing mechanisms, and capital-market alignment with decarbonization targets.',
  },
  {
    title: 'Banking & Credit Allocation',
    description:
      'Corporate underwriting, working-capital and trade-finance frictions, collateral constraints, and liquidity management in emerging-market banking.',
  },
  {
    title: 'Environmental & Energy Economics',
    description:
      'Macroeconomic determinants of renewable-energy deployment, energy transition capacity, and industrial emissions trajectories.',
  },
  {
    title: 'Climate Policy & Governance',
    description:
      'How institutional quality, environmental regulation, and economic policy uncertainty mediate financial and technological transition drivers.',
  },
  {
    title: 'Applied Econometrics',
    description:
      'Dynamic heterogeneous panel estimators, cross-sectional dependence diagnostics, cointegration testing, and bootstrap panel causality.',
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
      'Manage working-capital and trade-finance portfolios, translating quantitative financial indicators and regulatory exposures into formal credit memorandums for risk committees.',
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
      'Performed credit risk analysis and portfolio monitoring for export-oriented manufacturing firms, structuring working-capital and international trade-finance facilities.',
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
    summary: 'Macroeconomic panel construction (WDI, IMF, OECD.Stat, WGI, WUI), Git, Zotero.',
    items: ['WDI', 'IMF', 'OECD.Stat', 'WGI', 'WUI', 'Git', 'Zotero'],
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
    proficiency: 'Full professional proficiency — IELTS Academic 7.0 (L: 7.5, R: 7.0, S: 7.0, W: 6.5)',
  },
  {
    language: 'German',
    proficiency: 'Elementary proficiency',
  },
  {
    language: 'Urdu / Punjabi',
    proficiency: 'Native',
  },
];

export const appliedProjects = [
  {
    name: 'Green Sialkot',
    url: 'https://greensialkot.com',
    displayUrl: 'greensialkot.com',
    role: 'Founder & Developer',
    period: 'Jul 2026 – Present',
    status: 'Independent Sustainability Web Prototype (In Development)',
    summary:
      'Developing a web-based tool to help export-oriented SMEs in Sialkot estimate operational carbon footprints and integrate third-party API-based carbon offsetting workflows.',
    context:
      'Sialkot’s export manufacturing cluster sits at the intersection of international trade compliance and environmental vulnerability. Green Sialkot translates empirical climate-finance insights into an operational tool for SMEs preparing for emissions reporting and green credit access.',
    focusAreas: [
      'Operational Carbon Accounting',
      'Export-Oriented SMEs',
      'Third-Party Offset APIs',
      'Trade & Sustainability Readiness',
    ],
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
