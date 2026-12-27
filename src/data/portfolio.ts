export const profile = {
  name: 'Dilipan D G',
  role: 'Software Engineer',
  location: 'Chennai, India',
  linkedin: 'https://www.linkedin.com/in/dilipan-d-g/',
  github: '',
  email: 'dilipangopal@gmail.com',
  resume: '/resume.pdf',
};

interface Project {
  name: string;
  category: string;
  description: string;
  status?: string;
}

export const projects: Project[] = [
  {
    name: 'ROHO Wellness',
    category: 'Health & Wellness',
    description:
      'A digital wellness platform connecting service providers and customers, supporting onboarding, bookings and subscription management.',
  },
  {
    name: 'Slice by Network',
    category: 'Enterprise Operations',
    description:
      'An operations platform supporting merchant incentive programmes, transaction claims and payout management.',
  },
  {
    name: 'MiniGroup',
    category: 'Enterprise Analytics',
    description:
      'An analytics platform providing consolidated insights across finance, human resources, sales and business operations.',
  },
  {
    name: 'Sportline',
    category: 'Sports & Digital Experience',
    description:
      'A digital platform showcasing sports initiatives, experiences and collaboration opportunities.',
  },
  {
    name: 'AI Sports Performance Analytics',
    category: 'Personal Project',
    status: 'Planned / In Progress',
    description:
      'An envisioned AI-powered football analytics platform for tracking players, visualizing movements and analysing match performance using video footage.',
  },
];

export const skills = [
  {
    category: 'Frontend',
    technologies: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Redux Toolkit',
    ],
  },
  {
    category: 'Backend ',
    technologies: ['Node.js', 'Express.js', 'Python', 'FastAPI'],
  },
  {
    category: 'Cloud & DevOps',
    technologies: ['AWS', 'Docker', 'Jenkins', 'Git'],
  },
  {
    category: 'Engineering Practices',
    technologies: [
      'REST API Integration',
      'Responsive Development',
      'Product Planning',
      'AI-Assisted Development',
      'Technical Mentoring',
    ],
  },
];

export const experienceHighlights = [
  'Leading frontend development for client projects.',
  'Mentoring and training junior developers and interns.',
  'Collaborating with backend engineers and cross-functional teams.',
  'Understanding business requirements and contributing to product planning.',
  'Exploring AI-integrated workflows.',
];

export const achievements = [
  {
    title: 'Rockstar of the Month',
    issuer: 'doodleblue Innovations',
    date: 'October 2026',
  },
];

export const interests = [
  'Football — Manchester United supporter',
  'Cricket',
  'Badminton',
  'Nonfiction reading',
  'Writing',
];
