export const profile = {
  name: 'Vijayakumar Kuberan',
  role: 'Software Developer',
  tagline: 'I build AI-driven automation, dynamic websites, and database and API integrations that help businesses run faster.',
  email: 'kubekuberan60@gmail.com',
  phone: '076 185 6976',
  location: 'Vaddukoddai, Sri Lanka',
  linkedin: 'https://linkedin.com/in/vijayakumar-kuberan-62a887301',
  cv: '/Kuberan_Vijayakumar_CV.pdf',
  about: [
    'Software developer with hands-on experience in web and front-end development, API integration, Python and AI-driven automation.',
    'I currently work at Digit Web Lanka, building AI automation, dynamic websites, database and API integrations, and automated workflows. I hold an HND and a BSc in Software Engineering.',
    'Motivated, quick to learn and focused on delivering clean, reliable work.',
  ],
}

export const roles = ['Software Developer', 'AI Automation Developer', 'Dynamic Web Developer', 'API & Database Integration']

export const stats = [
  { to: 3, suffix: '+', label: 'APIs integrated' },
  { to: 24, suffix: '+', label: 'Technologies used' },
  { to: 2, suffix: '', label: 'Qualifications: HND & BSc' },
  { from: 2020, to: 2025, suffix: '', label: 'Career started' },
]

export const skills = [
  { group: 'Languages', items: ['HTML & CSS', 'Python', 'SQL'] },
  { group: 'Frameworks', items: ['React', 'Shopify Store Development'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQL Server'] },
  { group: 'Web & Servers', items: ['Web Development', 'Dynamic Websites', 'Front-End Development', 'Database Integration', 'Linux Servers (Contabo)'] },
  { group: 'Tools', items: ['VS Code', 'DevOps', 'Shopify API', 'Google Ads API', 'Google SEO APIs', 'Python Automation', 'SEO'] },
  { group: 'AI Skills', items: ['AI-assisted development', 'AI workflow automation', 'Prompt engineering', 'LLM & API integration'] },
]

export const softSkills = ['Communication', 'Teamwork', 'Problem Solving', 'Time Management', 'Adaptability', 'Attention to Detail', 'Willingness to Learn']

export const experience = [
  {
    title: 'Software Developer',
    company: 'Digit Web Lanka',
    period: 'Feb 2026 – Present',
    points: [
      'Develop and maintain websites and front-end interfaces using HTML, CSS and React.',
      'Build automation tools and integrate third-party APIs to streamline workflows.',
      'Develop and customise Shopify stores and themes, supporting e-commerce and SEO tooling.',
      'Integrate the Shopify API, Google Ads API and Google SEO APIs to pull and manage store, ads and search data.',
      'Automate workflows and reporting with Python scripts, and manage PostgreSQL / MySQL databases.',
      'Use AI tools to speed up development, automate content and SEO tasks.',
      'Deploy and manage applications on Contabo Linux servers, applying DevOps practices.',
    ],
  },
  {
    title: 'Software Development Intern',
    company: 'Digit Web Lanka',
    period: 'Aug 2025 – Jan 2026',
    points: ['Trained in software development and web technologies, then promoted to a permanent full-time role.'],
  },
]

// Projects section is hidden for now (GitHub is being restructured).
// Re-add <Projects /> in App.jsx and 'Projects' to `nav` when ready.
export const projects = [
  {
    title: 'Sales Dashboard',
    tag: 'Dashboard · Shopify API',
    text: 'Live sales dashboard for an e-commerce store. Google Apps Script pulls data from the Shopify Admin API and the results are displayed on a hosted web front end.',
    stack: ['Shopify Admin API', 'Apps Script', 'JavaScript', 'Vercel'],
  },
  {
    title: 'Blog Optimisation Toolkit',
    tag: 'Automation · AI · SEO',
    text: 'Python tooling that optimises blog content for SEO: schema generation, FAQ markup, length limits and HTML fixes, with AI output verified rather than trusted blindly.',
    stack: ['Python', 'LLM', 'JSON-LD', 'SEO'],
  },
  {
    title: 'Staff Requirements Dashboard',
    tag: 'Web app · Internal tool',
    text: 'Internal dashboard for managing and tracking staff requirements, deployed to Vercel with a shared repository workflow.',
    stack: ['React', 'Vercel', 'Git'],
  },
  {
    title: 'Shopify Store Development',
    tag: 'E-commerce',
    text: 'Theme development and customisation for multiple Shopify stores, with SEO work and API-driven workflow automation.',
    stack: ['Shopify', 'Liquid', 'SEO', 'Python'],
  },
]

export const education = [
  { title: 'BSc in Software Engineering', place: 'ICBT Jaffna Campus | Cardiff Metropolitan University, UK', period: 'Completed Oct 2026', note: 'Transcripts awaited' },
  { title: 'Higher National Diploma in Software Engineering', place: 'ICBT Jaffna Campus', period: 'Mar 2024 – Jun 2025' },
  { title: 'G.C.E. Ordinary Level & Advanced Level', place: 'Jaffna College, Vaddukoddai', period: 'O/L 2019 · A/L 2022', note: 'A/L stream: Mathematics' },
]

export const languages = ['Tamil', 'English']
export const nav = ['About', 'Skills', 'Experience', 'Education', 'Contact']
