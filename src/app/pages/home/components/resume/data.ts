export interface ResumeExperience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: string;
  readonly employmentType: string;
  readonly responsibilities: readonly string[];
  readonly technologies: readonly string[];
}

export interface ResumeEducation {
  readonly institution: string;
  readonly credential: string;
  readonly period: string;
}

export const resumeProfile = {
  name: 'Muazzam Younus',
  role: 'Senior Frontend / UI Engineer',
  location: 'Lahore, Pakistan',
  headline: 'I build fast, accessible interfaces and the design systems behind them.',
  summary: [
    'I am a Senior UI Engineer who has been building for the web since 2017. I work mainly in Angular, with React and Vue where a project needs them.',
    'I like component-driven interfaces, micro-frontend architecture and pixel-accurate layouts that stay maintainable as a product grows.',
    'I turn Figma and PSD designs into clean, reusable code, and I care about performance, accessibility and visual consistency.'
  ],
  email: 'muazzam.younus925@gmail.com',
  phone: '+92 333 747 0794',
  website: 'https://www.muazzamyounus.com/',
  linkedin: 'https://www.linkedin.com/in/muazzamyounus/',
  github: 'https://github.com/Muazzam001',
  languages: ['Urdu', 'English', 'Punjabi', 'Saraiki']
} as const;

export const resumeSkillGroups = [
  {
    label: 'Frameworks',
    skills: ['Angular', 'React', 'Vue.js', 'TypeScript', 'JavaScript', 'Micro-frontends']
  },
  {
    label: 'UI libraries & styling',
    skills: [
      'Angular Material',
      'Syncfusion',
      'PrimeNG',
      'Material UI',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5 / CSS3',
      'SASS / SCSS / LESS'
    ]
  },
  {
    label: 'Design & CMS',
    skills: [
      'Design systems',
      'Atomic Design',
      'Figma / XD / PSD to code',
      'WordPress',
      'Shopify',
      'Joomla'
    ]
  },
  {
    label: 'Tools & practices',
    skills: [
      'REST APIs',
      'PHP / Laravel / MySQL',
      'Accessibility',
      'Performance & SEO',
      'Git',
      'Agile / Scrum / Kanban'
    ]
  }
] as const;

export const dataExperience: readonly ResumeExperience[] = [
  {
    id: 'bitlogix',
    company: 'BITLogix',
    role: 'Senior UI Engineer',
    period: 'May 2021 – Present',
    employmentType: 'Full-time',
    responsibilities: [
      'Led frontend development of an enterprise promotion and event management app, upgrading it from Angular 12 to Angular 19 with a micro-frontend architecture.',
      'Applied Atomic Design principles to improve scalability and maintainability.',
      'Built the frontend of a laboratory information system (LIMS) with Angular Material and a modular component architecture.',
      'Designed and built a complete web app for a German client in Angular 10.',
      'Built design systems for several projects, using reusable components and standard visual patterns.',
      'Improved legacy Angular v11 apps with PrimeNG.',
      'Built landing pages and dashboards for in-house products in React, Material UI and Tailwind CSS.',
      'Mentored and trained interns for six months.'
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Syncfusion',
      'Angular Material',
      'PrimeNG',
      'React',
      'Material UI',
      'Tailwind CSS'
    ]
  },
  {
    id: 'ababeel',
    company: 'Ababeel Technologies',
    role: 'Web Development Specialist',
    period: 'Apr 2017 – Present',
    employmentType: 'Freelance',
    responsibilities: ['Freelance web development alongside full-time roles.'],
    technologies: []
  },
  {
    id: 'ivylab',
    company: 'IvyLab Technologies',
    role: 'Senior UI Developer',
    period: 'Sep 2020 – Apr 2021',
    employmentType: 'Contract',
    responsibilities: [
      'Shaped and delivered UI development across several web applications.',
      'Built reusable, modular UI components that reduced code complexity and build size.',
      'Set and enforced frontend coding standards, accessibility and cross-browser compatibility.',
      'Tested, debugged and optimised UIs before production releases.',
      'Mentored junior developers.'
    ],
    technologies: ['React', 'Tailwind CSS', 'Laravel', 'Node.js', 'Bootstrap']
  },
  {
    id: 'smart-insider',
    company: 'Smart Insider',
    role: 'Front End UI Developer',
    period: 'Apr 2019 – May 2020',
    employmentType: 'Contract',
    responsibilities: [
      'Led full website redesigns to improve navigation, user experience and SEO.',
      'Built and optimised landing pages in HTML, CSS and Vue.js.',
      'Developed mobile-first features and worked closely with backend developers and designers.',
      'Supported senior developers in high-priority sprints.'
    ],
    technologies: ['Vue.js', 'MDBootstrap', 'HTML', 'CSS', 'PHP Symfony']
  },
  {
    id: 'heraldlynx',
    company: 'HeraldLynx',
    role: 'WordPress UI Developer',
    period: 'Apr 2018 – Apr 2019',
    employmentType: 'Full-time',
    responsibilities: [
      'Reviewed existing website code and planned upgrades with the development team.',
      'Built and maintained WordPress and Joomla sites with responsive layouts.',
      'Improved loading speed, SEO and cross-browser compatibility on corporate sites.',
      'Built responsive components with Bootstrap and Foundation.',
      'Trained and supported clients to manage their own content.'
    ],
    technologies: ['WordPress', 'Joomla', 'Bootstrap', 'Foundation']
  },
  {
    id: 'axcelworld',
    company: 'AxcelWorld',
    role: 'Front End Developer',
    period: 'Dec 2016 – Mar 2018',
    employmentType: 'Full-time',
    responsibilities: [
      'Maintained and updated client websites.',
      'Designed and built responsive interfaces for client projects.',
      'Optimised images, scripts and styles for speed.',
      'Added form validation and input handling.',
      'Worked with backend developers and designers on UI and business logic.'
    ],
    technologies: ['HTML5', 'Bootstrap', 'PHP', 'WordPress']
  }
];

export const dataEducation: readonly ResumeEducation[] = [
  {
    institution: 'Iqra University, Islamabad Campus',
    credential: "Bachelor's degree, Computer Science (BSCS)",
    period: '2011 – 2015'
  },
  {
    institution: 'Brain College of Sciences',
    credential: 'High school, Pre-Medical',
    period: '2007 – 2009'
  }
];
