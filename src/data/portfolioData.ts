export type SectionId =
  | 'overview'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'contact';

export type AccentTheme = 'cyan' | 'violet' | 'amber';

export interface ThemePalette {
  id: AccentTheme;
  label: string;
  primaryHex: string;
  secondaryHex: string;
  threePrimary: number;
  threeSecondary: number;
  threeGlow: number;
}

export const THEME_PALETTES: Record<AccentTheme, ThemePalette> = {
  cyan: {
    id: 'cyan',
    label: 'Cyber Cyan',
    primaryHex: '#22d3ee',
    secondaryHex: '#6366f1',
    threePrimary: 0x22d3ee,
    threeSecondary: 0x6366f1,
    threeGlow: 0x38bdf8,
  },
  violet: {
    id: 'violet',
    label: 'Neural Violet',
    primaryHex: '#a78bfa',
    secondaryHex: '#ec4899',
    threePrimary: 0xa78bfa,
    threeSecondary: 0xec4899,
    threeGlow: 0xc084fc,
  },
  amber: {
    id: 'amber',
    label: 'Solar Amber',
    primaryHex: '#fbbf24',
    secondaryHex: '#f97316',
    threePrimary: 0xfbbf24,
    threeSecondary: 0xf97316,
    threeGlow: 0xfcd34d,
  },
};

export interface StationMeta {
  id: SectionId;
  code: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  // 3D world target around the orbital system
  orbitRadius: number;
  orbitAngle: number;
  orbitHeight: number;
  cameraOffset: [number, number, number];
  geometryType: 'icosahedron' | 'octahedron' | 'dodecahedron' | 'torusKnot' | 'box' | 'cone';
}

export const STATIONS: StationMeta[] = [
  {
    id: 'overview',
    code: '01',
    label: 'Neural Core',
    shortLabel: 'Overview',
    subtitle: 'Profile & Full-Stack + AI Vision',
    orbitRadius: 0,
    orbitAngle: 0,
    orbitHeight: 0,
    cameraOffset: [0, 1.4, 9.2],
    geometryType: 'icosahedron',
  },
  {
    id: 'experience',
    code: '02',
    label: 'Experience Orbit',
    shortLabel: 'Experience',
    subtitle: 'OpenGrad Foundation · Student Success',
    orbitRadius: 4.5,
    orbitAngle: 0.4,
    orbitHeight: 1.0,
    cameraOffset: [2.8, 1.8, 4.6],
    geometryType: 'octahedron',
  },
  {
    id: 'projects',
    code: '03',
    label: 'Project Lab',
    shortLabel: 'Projects',
    subtitle: 'AI/ML & Agentic RAG Systems',
    orbitRadius: 5.2,
    orbitAngle: 1.65,
    orbitHeight: -0.6,
    cameraOffset: [-2.4, 1.4, 4.8],
    geometryType: 'torusKnot',
  },
  {
    id: 'skills',
    code: '04',
    label: 'Skill Matrix',
    shortLabel: 'Skills',
    subtitle: 'Languages, Frameworks, Cloud & AI',
    orbitRadius: 4.8,
    orbitAngle: 2.95,
    orbitHeight: 0.85,
    cameraOffset: [-3.2, 1.9, 4.2],
    geometryType: 'dodecahedron',
  },
  {
    id: 'achievements',
    code: '05',
    label: 'Hackathon Beacon',
    shortLabel: 'Achievements',
    subtitle: 'Competitions & Team Leadership',
    orbitRadius: 5.0,
    orbitAngle: 4.15,
    orbitHeight: -0.95,
    cameraOffset: [2.2, 1.1, 4.8],
    geometryType: 'box',
  },
  {
    id: 'contact',
    code: '06',
    label: 'Comms & Education',
    shortLabel: 'Contact',
    subtitle: 'Academic Path & Direct Links',
    orbitRadius: 4.6,
    orbitAngle: 5.35,
    orbitHeight: 0.65,
    cameraOffset: [3.2, 1.5, 4.4],
    geometryType: 'cone',
  },
];

export const PROFILE = {
  name: 'Swaroop Roy',
  role: 'Software Developer Intern · Full-Stack & AI/ML Engineer',
  location: 'Bhilai, Chhattisgarh, India',
  phone: '+91 9691082938',
  email: 'swarooproy85@gmail.com',
  linkedin: 'https://www.linkedin.com/in/swaroop-roy-16045638b',
  linkedinDisplay: 'linkedin.com/in/swaroop-roy-16045638b',
  github: 'https://github.com/SWAROOP-ROY',
  githubDisplay: 'github.com/SWAROOP-ROY',
  portfolioUrl: 'https://swaroop-roy.github.io/portfolio',
  portfolioDisplay: 'swaroop-roy.github.io/portfolio',
  summary:
    'Results-driven Software Developer Intern with a strong academic foundation in Computer Applications and technical proficiency in Full-Stack development. Quick learner with hands-on experience in Java, Python, and JavaScript frameworks like React and Flask. Proven leadership abilities through team-based hackathons and a commitment to building scalable, AI-integrated solutions to solve complex challenges.',
};

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Student Success Manager',
    organization: 'OpenGrad Foundation',
    location: 'Bijapur, Chhattisgarh',
    period: 'Present',
    highlights: [
      'Guide and mentor students through their academic and career journey, helping them stay on track with learning goals and outcomes.',
      'Monitor student progress and engagement, identify those who need support, and follow up with timely interventions.',
      'Coordinate with students, parents, and program teams to resolve queries and improve the overall learner experience.',
      'Apply a technical background to support students interested in IT and development pathways.',
    ],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  roleTag: string;
  stack: string[];
  highlights: string[];
  architectureStages: string[];
  githubUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fake-profile-detection',
    title: 'Fake Profile Detection System',
    subtitle: 'AI-Driven Fraudulent Account Classifier',
    roleTag: 'Team Lead',
    stack: ['Python', 'AI/ML', 'Scikit-learn', 'Pandas', 'NumPy'],
    highlights: [
      'Engineered an AI-driven detection system using Python and its libraries to identify fraudulent Instagram accounts with high accuracy.',
      'Managed a development team to implement data preprocessing and anomaly detection algorithms, enhancing platform security.',
      'Optimized model performance through feature engineering and classification techniques.',
    ],
    architectureStages: [
      'Profile Metadata Ingestion',
      'Feature Engineering & Preprocessing',
      'Anomaly & Classification Model',
      'Authenticity Confidence Output',
    ],
    githubUrl: 'https://github.com/SWAROOP-ROY',
  },
  {
    id: 'agentic-rag-techpath',
    title: 'Agentic RAG System (Techpath)',
    subtitle: 'Multi-Step Reasoning & Retrieval Platform',
    roleTag: 'Full-Stack & AI',
    stack: ['Python', 'Flask', 'React', 'LLMs', 'Agentic RAG'],
    highlights: [
      'Developed an Agentic Retrieval-Augmented Generation (RAG) system utilizing Python and Flask to intelligently process, retrieve, and synthesize contextual data.',
      'Integrated Large Language Models (LLMs) with multi-step reasoning agents to dynamically execute tasks and improve query accuracy.',
      'Built a responsive front-end interface using React to facilitate seamless user interactions and complex technical queries.',
    ],
    architectureStages: [
      'React Query Interface',
      'Flask Orchestration API',
      'Multi-Step Reasoning Agent',
      'Contextual Vector Retrieval & LLM Synthesis',
    ],
    githubUrl: 'https://github.com/SWAROOP-ROY',
  },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'Python', 'SQL'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'Node.js', 'Flask', 'NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    category: 'Databases & Cloud',
    items: ['MySQL', 'Amazon Web Services (AWS)'],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const ALL_SKILL_NODES = TECHNICAL_SKILLS.flatMap((group) =>
  group.items.map((name) => ({ name, category: group.category }))
);

export interface AchievementItem {
  title: string;
  tag: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'TCS CodeVita Season 13',
    tag: 'Global Programming Contest',
    description:
      'Participated in the global programming contest, solving complex algorithmic challenges under time constraints.',
  },
  {
    title: 'HackOMania 2K25 & Sentinel AI',
    tag: 'National-Level Hackathon',
    description:
      'Developed a project outline for multi-layered AI detection and image forensics for a national-level hackathon.',
  },
  {
    title: 'Tata Crucible Campus Quiz 2025',
    tag: 'Business & Academic Quiz',
    description:
      'Secured certificates for preliminary levels in a highly competitive business and academic environment.',
  },
  {
    title: 'Team Leadership — Prayatna 3.0 & HackOMania',
    tag: 'Team Leader',
    description:
      'Appointed as Team Leader for "Prayatna 3.0" and "HackOMania" initiatives, overseeing strategy and technical execution.',
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  timeline: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Shri Shankaracharya Technical Campus (SSTC)',
    location: 'Junwani, Bhilai',
    timeline: 'Expected 2027',
  },
  {
    degree: 'BSc Computer Science',
    institution: 'Christ College',
    location: 'Jagdalpur',
    timeline: 'Completed',
  },
];

export const SOFT_SKILLS = [
  'Communication',
  'Problem-solving',
  'Teamwork',
  'Leadership',
  'Time Management',
  'Adaptability',
];

export const LANGUAGES = [
  { name: 'English', level: 'Professional Proficiency' },
  { name: 'Hindi', level: 'Native / Bilingual Proficiency' },
];
