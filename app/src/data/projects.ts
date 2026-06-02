import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 1,
    index: '01 / 03',
    year: '2024',
    category: 'AI Security · Automation',
    title: 'AI Cyber_Guard',
    subtitle: 'Automated Vulnerability Scanner',
    description:
      'An automated web vulnerability scanner leveraging an AI Support Vector Machine (SVM) model to instantly detect critical injection payloads (SQLi & XSS), fully integrated with n8n workflow automation for real-time Telegram security alerts.',
    tags: ['Python', 'SVM', 'n8n', 'Telegram API', 'Burp Suite'],
    pattern: 'grid',
    accentColor: '#ff6b35',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 2,
    index: '02 / 03',
    year: '2024',
    category: 'AI Orchestration · Multi-Model',
    title: 'AI Assistance_Jarvis',
    subtitle: 'Local Multi-Model Intelligence Orchestrator',
    description:
      'A highly optimized security co-pilot and local orchestrator that routes queries dynamically between offline open-source LLMs and cloud APIs, featuring a low-latency administrative dashboard.',
    tags: ['React', 'TypeScript', 'LLaMA', 'Gemini', 'Claude'],
    pattern: 'lines',
    accentColor: '#5a9fd4',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
  {
    id: 3,
    index: '03 / 03',
    year: '2024',
    category: 'Neural Pipeline · Automation',
    title: 'Multi-Model AI Routing',
    subtitle: 'Neural Automation Pipeline',
    description:
      'Advanced neural pipeline streamlining secure automated orchestration loops across STT, Computer Vision asset verification, and highly structured vector-based RAG knowledgebases.',
    tags: ['Python', 'FastAPI', 'Vector DB', 'STT', 'OpenCV'],
    pattern: 'circles',
    accentColor: '#d4a017',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
  },
];
