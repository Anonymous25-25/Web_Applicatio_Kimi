import type { Skill, Stat } from '@/types';

export const skills: Skill[] = [
  { label: 'Python', percentage: 95 },
  { label: 'JavaScript', percentage: 90 },
  { label: 'React', percentage: 88 },
  { label: 'AI / ML', percentage: 92 },
  { label: 'Cybersecurity', percentage: 96 },
  { label: 'UI/UX Design', percentage: 85 },
  { label: 'GenAI / LLM APIs', percentage: 90 },
  { label: 'Automation', percentage: 94 },
];

export const stats: Stat[] = [
  { target: 3, label: 'Live Projects', suffix: '' },
  { target: 5, label: 'Disciplines', suffix: '' },
  { target: 15, label: 'Tools Mastered', suffix: '+' },
  { target: 99, label: 'Security Score', suffix: '' },
];

export const techStack = {
  languages: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  frameworks: ['React', 'Tailwind', 'Flask', 'FastAPI', 'Pandas'],
  tools: ['Nmap', 'Metasploit', 'Wireshark', 'Burp Suite', 'Git'],
  ai: ['Gemini', 'Claude', 'OpenAI', 'SVM', 'n8n'],
};
