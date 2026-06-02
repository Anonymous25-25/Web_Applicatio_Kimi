import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 1,
    index: '01 / 05',
    title: 'AI Security & Automation',
    description:
      'Developing intelligent security systems powered by machine learning models for real-time threat detection and automated response.',
    tags: ['Python', 'SVM', 'n8n', 'Telegram API'],
    icon: 'shield',
  },
  {
    id: 2,
    index: '02 / 05',
    title: 'Vulnerability Assessment',
    description:
      'Automated web application scanning with AI-enhanced payload detection for SQL injection, XSS, and critical vulnerability identification.',
    tags: ['Burp Suite', 'Nmap', 'OWASP', 'Custom Tools'],
    icon: 'lock',
  },
  {
    id: 3,
    index: '03 / 05',
    title: 'Multi-Model AI Integration',
    description:
      'Orchestrating local and cloud-based LLMs through intelligent routing systems with low-latency administrative dashboards.',
    tags: ['Gemini', 'Claude', 'OpenAI', 'LLaMA'],
    icon: 'brain',
  },
  {
    id: 4,
    index: '04 / 05',
    title: 'Front-end Development',
    description:
      'Building responsive, performant web interfaces with React, TypeScript, and Tailwind — pixel-perfect on every screen.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
    icon: 'code',
  },
  {
    id: 5,
    index: '05 / 05',
    title: 'Neural Automation Pipelines',
    description:
      'End-to-end automation workflows integrating speech-to-text, computer vision, and vector-based RAG knowledge systems.',
    tags: ['STT', 'CV', 'RAG', 'Vector DBs'],
    icon: 'workflow',
  },
];
