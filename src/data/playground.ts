/*
  Side projects and experiments. Descriptions are taken from each repository's
  own code and README. Keep it factual: add ideas only from the developer.
*/

export type Experiment = {
  name: string
  description: string
  technologies: string[]
  repositoryUrl: string
  /* Left out when there is nothing to visit. */
  liveUrl?: string
}

export type Shelf = {
  title: string
  experiments: Experiment[]
}

const repository = (name: string) => `https://github.com/shukla-yashasvi/${name}`

export const shelves: Shelf[] = [
  {
    title: 'Games and oddities',
    experiments: [
      {
        name: 'Do You Like Yashasvi?',
        description:
          'One question. Yes grows every time you press No, until it covers the screen.',
        technologies: ['React', 'TypeScript', 'Vite'],
        liveUrl: 'https://do-you-like-yashasvi.vercel.app/',
        repositoryUrl: repository('do-you-like-yashasvi'),
      },
      {
        name: 'Rochambeau',
        description: 'Stone, paper, scissors against the computer, with a running score.',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        liveUrl: 'https://rochambeau-jade.vercel.app/',
        repositoryUrl: repository('rochambeau'),
      },
      {
        name: 'Noughts and Crosses',
        description: 'Tic-tac-toe in the browser.',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        liveUrl: 'https://noughts-and-crosses-gilt.vercel.app/',
        repositoryUrl: repository('noughts-and-crosses'),
      },
      {
        name: 'Probe',
        description:
          'A multiple-choice quiz, one question at a time, with questions fetched from an API.',
        technologies: ['React', 'JavaScript'],
        liveUrl: 'https://probe-five.vercel.app/',
        repositoryUrl: repository('probe'),
      },
    ],
  },
  {
    title: 'Interfaces and apps',
    experiments: [
      {
        name: 'The Chronicles',
        description:
          'A news reader with categories, fetching from GNews through serverless functions.',
        technologies: ['React', 'Vercel Functions', 'GNews API'],
        liveUrl: 'https://the-chronicles.vercel.app/',
        repositoryUrl: repository('theChronicles'),
      },
      {
        name: 'Kanbanix',
        description: 'A drag-and-drop Kanban board styled like a terminal.',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        liveUrl: 'https://kanbanix.vercel.app/',
        repositoryUrl: repository('kanbanix'),
      },
      {
        name: 'Docket Docs',
        description: 'Draggable note cards with animated movement.',
        technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
        liveUrl: 'https://docket-docs.vercel.app/',
        repositoryUrl: repository('docketDocs'),
      },
      {
        name: 'Nom Nom Nomad',
        description: 'A food ordering interface with a menu and a cart.',
        technologies: ['React', 'React Router', 'Vite'],
        liveUrl: 'https://nom-nom-nomad.vercel.app/',
        repositoryUrl: repository('nom-nom-nomad'),
      },
    ],
  },
  {
    title: 'Machine learning and research',
    experiments: [
      {
        name: 'Ames House Prices',
        description:
          'A house price model taken from training to a FastAPI service with a browser front end.',
        technologies: ['Python', 'FastAPI'],
        liveUrl: 'https://ames-house-price-predict.netlify.app/',
        repositoryUrl: repository('ames-housing-price-prediction'),
      },
      {
        name: 'RL Memory Management',
        description:
          'A toy simulation comparing a learned memory policy with a rule-based one. Supports a research paper.',
        technologies: ['Python', 'Reinforcement learning'],
        repositoryUrl: repository('RL-Implementation'),
      },
      {
        name: 'RAG Evaluation',
        description:
          'Retrieval-augmented generation compared with a no-retrieval baseline. Supports a research paper.',
        technologies: ['Python', 'BM25', 'RAGAS'],
        repositoryUrl: repository('RAG-Implementation'),
      },
      {
        name: 'Applied ML Systems',
        description:
          'Notebooks on classical machine learning, deep learning and language processing.',
        technologies: ['Python', 'Jupyter'],
        repositoryUrl: repository('applied-ml-systems'),
      },
    ],
  },
]
