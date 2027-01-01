export const profile = {
  name: 'Dilipan D G',
  role: 'Software Engineer',
  location: 'Chennai, India',
  linkedin: 'https://www.linkedin.com/in/dilipan-d-g/',
  github: '',
  email: 'dilipangopal@gmail.com',
  resume: '/resume.pdf',
  resumeFilename: 'Dilipan-D-G-Resume.pdf',
  enquirySubject: 'Portfolio enquiry',
};

export const roles = [
  'Recruiter / HR professional',
  'Engineering manager / Technical lead',
  'Startup founder',
  'Business owner',
  'Potential client',
  'Software engineer / Developer',
  'Student',
  'Other',
];
export const purposes = [
  'Job opportunity',
  'Freelance project',
  'Technical collaboration',
  'Business partnership',
  'Professional networking',
  'Portfolio feedback',
  'General enquiry',
  'Other',
];

interface Project {
  name: string;
  category: string;
  description: string;
  kind: 'professional' | 'personal';
  status?: string;
}

export const projects: Project[] = [
  {
    name: 'ROHO Wellness',
    category: 'Health & Wellness',
    description:
      'A digital wellness platform connecting service providers and customers, supporting onboarding, bookings and subscription management.',
    kind: 'professional',
  },

  {
    name: 'Slice by Network',
    category: 'Enterprise Operations',
    description:
      'An operations platform supporting merchant incentive programmes, transaction claims and payout management.',
    kind: 'professional',
  },
  {
    name: 'MiniGroup',
    category: 'Enterprise Analytics',
    description:
      'An analytics platform providing consolidated insights across finance, human resources, sales and business operations.',
    kind: 'professional',
  },
  {
    name: 'Trident',
    category: 'Property Management',
    description:
      'A centralized property administration platform for managing properties, users, amenities, services, payments, content and operational reports.',
    kind: 'professional',
  },
  {
    name: 'AI Sports Performance Analytics',
    category: 'Personal Project',
    status: 'In Progress',
    description:
      'An envisioned AI-powered football analytics platform for tracking players, visualizing movements and analysing match performance using video footage.',
    kind: 'personal',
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
  'Writing',
  'Nonfiction reading',
  'Cricket',
  'Football',
  'Badminton',
  'Traveling',
  'Exploring new technologies',
];

export const engineeringPrinciples = [
  {
    title: 'Product thinking',
    description: 'Understand the problem before deciding on a solution.',
  },
  {
    title: 'Engineering',
    description: 'Build practical, reliable and maintainable solutions.',
  },
  {
    title: 'Ownership',
    description: 'Take accountability for the work and its delivery.',
  },
  {
    title: 'Collaboration',
    description: 'Learn, communicate and deliver effectively with others.',
  },
];
