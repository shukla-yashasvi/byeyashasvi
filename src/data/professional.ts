/* Professional content. Keep it factual: nothing here may be inferred. */

export type Project = {
  name: string
  subtitle: string
  description: string
  technologies: string[]
  liveUrl: string
  repositoryUrl: string
}

export type Role = {
  company: string
  title: string
  period: string
  location: string
  summary: string
}

export type Degree = {
  degree: string
  institution: string
  years: string
}

export const projects: Project[] = [
  {
    name: 'CodeForge',
    subtitle: 'Distributed Coding Platform',
    description:
      'A coding platform with asynchronous submission and evaluation workflows for multi-language code execution, test-case validation and result processing.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Judge0'],
    liveUrl: 'https://codeforge-theta.vercel.app/',
    repositoryUrl: 'https://github.com/yashasvi-shukla-me/CodeForge',
  },
  {
    name: 'ModelForge',
    subtitle: 'AutoML & MLOps Platform',
    description:
      'A machine learning platform for model training, experiment tracking, versioning and deployment through a structured training-to-inference workflow.',
    technologies: ['Python', 'MLflow', 'Docker', 'AWS', 'FastAPI'],
    liveUrl: 'https://modelforge-five.vercel.app/',
    repositoryUrl: 'https://github.com/yashasvi-shukla-me/ModelForge',
  },
  {
    name: 'TalentForge',
    subtitle: 'Resume Intelligence Platform',
    description:
      'An NLP-powered resume analysis platform for skill extraction, job-profile matching and candidate ranking.',
    technologies: ['Python', 'FastAPI', 'NLP', 'Scikit-learn'],
    liveUrl: 'https://talentforge-one.vercel.app/',
    repositoryUrl: 'https://github.com/yashasvi-shukla-me/TalentForge',
  },
]

export const roles: Role[] = [
  {
    company: 'SaMa Innovation Labs',
    title: 'Full Stack Engineer',
    period: 'February 2026 – June 2026',
    location: 'Remote | Bengaluru, India',
    summary:
      'Developed backend services for a multi-tenant legal platform, including tenant isolation, JWT authentication, centralized audit logging and role-based resource-management workflows.',
  },
  {
    company: 'Credex Technology',
    title: 'Software Engineer',
    period: 'January 2023 – March 2023',
    location: 'Onsite | Noida, India',
    summary:
      'Contributed to React-based frontend development, reusable UI components and task-management functionality.',
  },
]

export const publicationVenue =
  'Presented and published in the proceedings of ICDCA 2026.'

export const papers: string[] = [
  'Reinforcement Learning for Memory Management in Language Model Agents',
  'Retrieval-Augmented Generation Systems: Architectures, Techniques, and Empirical Analysis',
]

export const degrees: Degree[] = [
  {
    degree: 'Master of Technology in Computer Science and Engineering',
    institution: 'KIET Group of Institutions',
    years: '2024–2026',
  },
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'RKGIT',
    years: '2019–2023',
  },
]
