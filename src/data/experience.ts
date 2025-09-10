export type Job = { role: string; company: string; start: string; end: string; points: string[] };

export const experience: Job[] = [
  {
    role: 'Developer-I',
    company: 'UST',
    start: 'Dec 2024',
    end: 'Present',
    points: [
      'Implementing GenAI into existing internal projects and building new GenAI-based PoCs.',
      'Working primarily with Python and LLM integrations for product features.'
    ]
  }
];
