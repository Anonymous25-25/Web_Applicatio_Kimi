import { Github, Linkedin, Twitter, MessageCircle } from 'lucide-react';

interface SocialIconProps {
  platform: 'github' | 'linkedin' | 'twitter' | 'whatsapp';
  href: string;
  className?: string;
}

const icons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  whatsapp: MessageCircle,
};

export function SocialIcon({ platform, href, className = '' }: SocialIconProps) {
  const Icon = icons[platform];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] text-steel hover:text-ember hover:border-ember/30 transition-all duration-300 ${className}`}
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}
