export type Project = {
    title: string;
    blurb: string;
    tech: string[];
    repo?: string;
    demo?: string;
    impact?: string;
    thumbnail?: string;
  };
  
  export const projects: Project[] = [
    {
      title: 'Tailor Management',
      blurb: 'End-to-end tailor shop management with order tracking and measurements.',
      tech: ['Angular', 'Spring Boot'],
      repo: 'https://github.com/vignandigoju', // per provided info
      demo: undefined,
      impact: 'Modularized flows for orders, customers, and deliveries.',
      thumbnail: '/thumbs/tailor.png'
    },
    {
      title: 'GenAI POCs',
      blurb: 'Internal prototypes integrating LLMs for search, summarization, and automation.',
      tech: ['Python', 'GenAI', 'LLM'],
      impact: 'Accelerated internal workflows with AI-assisted features.',
      thumbnail: '/thumbs/genai.png'
    },
    {
      title: 'Security Starter',
      blurb: 'Patterns for auth, role-based access, and secure API design.',
      tech: ['Spring Security', 'JWT'],
      thumbnail: '/thumbs/security.png'
    }
  ];
  