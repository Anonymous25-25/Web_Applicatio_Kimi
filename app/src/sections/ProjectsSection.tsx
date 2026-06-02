import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionLabel } from '@/components/SectionLabel';
import { TextReveal } from '@/components/TextReveal';
import { TechTag } from '@/components/TechTag';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    category: 'WEB APPLICATION SECURITY',
    title: 'SQL Injection Assessment',
    description: 'Hands-on testing and exploitation of SQL Injection vulnerabilities using manual techniques and professional security tools.',
    technologies: ['SQLMap', 'Burp Suite', 'OWASP Testing Guide'],
    glowColor: 'from-orange-500/40 to-orange-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(255,107,53,0.5)]',
    borderGlow: 'rgba(255, 107, 53, 0.3)',
  },
  {
    id: 2,
    category: 'WEB SECURITY',
    title: 'Cross-Site Scripting Analysis',
    description: 'Research and practical demonstrations of Reflected, Stored, and DOM-based XSS vulnerabilities.',
    technologies: ['Burp Suite', 'JavaScript', 'OWASP'],
    glowColor: 'from-orange-500/40 to-orange-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(255,107,53,0.5)]',
    borderGlow: 'rgba(255, 107, 53, 0.3)',
  },
  {
    id: 3,
    category: 'WEB SECURITY',
    title: 'IDOR Vulnerability Research',
    description: 'Testing methodologies for insecure direct object references and access control weaknesses.',
    technologies: ['Burp Suite', 'OWASP', 'Authorization Testing'],
    glowColor: 'from-orange-500/40 to-orange-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(255,107,53,0.5)]',
    borderGlow: 'rgba(255, 107, 53, 0.3)',
  },
  {
    id: 4,
    category: 'ACTIVE DIRECTORY',
    title: 'Active Directory Attack Simulation',
    description: 'Enumeration, privilege escalation, and attack path analysis in Active Directory lab environments.',
    technologies: ['BloodHound', 'Windows', 'Active Directory'],
    glowColor: 'from-purple-500/40 to-purple-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(168,85,247,0.5)]',
    borderGlow: 'rgba(168, 85, 247, 0.3)',
  },
  {
    id: 5,
    category: 'NETWORK SECURITY',
    title: 'Network Reconnaissance Framework',
    description: 'Network mapping, service enumeration, and attack surface discovery using industry-standard tools.',
    technologies: ['Nmap', 'Wireshark', 'Netcat'],
    glowColor: 'from-blue-500/40 to-blue-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(59,130,246,0.5)]',
    borderGlow: 'rgba(59, 130, 246, 0.3)',
  },
  {
    id: 6,
    category: 'SECURITY ASSESSMENT',
    title: 'Web Application Security Review',
    description: 'Comprehensive vulnerability assessment aligned with OWASP methodologies.',
    technologies: ['OWASP', 'Burp Suite', 'Security Auditing'],
    glowColor: 'from-green-500/40 to-green-500/0',
    glowClass: 'shadow-[0_20px_40px_-20px_rgba(34,197,94,0.5)]',
    borderGlow: 'rgba(34, 197, 94, 0.3)',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.23, 1, 0.82, 1],
    },
  },
};

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section ref={sectionRef} id="projects" className="relative bg-black overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Ambient Glow Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="px-6 md:px-12 lg:px-20 mb-16 md:mb-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <SectionLabel text="Projects" />
            </motion.div>

            <div className="flex flex-col gap-4 mb-12">
              <TextReveal
                text="PROJECTS"
                as="h2"
                className="font-display text-5xl md:text-6xl text-bone"
                delay={0.1}
                staggerDelay={0.04}
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="font-body text-base md:text-lg text-steel max-w-2xl leading-relaxed"
              >
                Real-world offensive security projects, vulnerability research, and penetration testing labs.
              </motion.p>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="px-6 md:px-12 lg:px-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group"
              >
                <div
                  className={`relative h-full rounded-3xl overflow-hidden transition-all duration-500 ${
                    hoveredCard === project.id ? 'scale-105' : 'scale-100'
                  }`}
                >
                  {/* Card Background with Glassmorphism */}
                  <div
                    className="absolute inset-0 backdrop-blur-xl bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-white/[0.01] border transition-all duration-500"
                    style={{
                      borderColor:
                        hoveredCard === project.id
                          ? project.borderGlow
                          : 'rgba(255, 255, 255, 0.1)',
                    }}
                  />

                  {/* Glow Effect at Bottom */}
                  <div
                    className={`absolute -bottom-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-all duration-500 ${
                      hoveredCard === project.id ? 'opacity-100' : 'opacity-60'
                    }`}
                    style={{
                      background: `linear-gradient(180deg, ${project.glowColor})`,
                    }}
                  />

                  {/* Inner Shadow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />

                  {/* Content */}
                  <div className="relative z-20 p-8 md:p-10 h-full flex flex-col">
                    {/* Category Badge */}
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.2 + (project.id - 1) * 0.1 }}
                      className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-steel mb-6 inline-block"
                    >
                      {project.category}
                    </motion.span>

                    {/* Title */}
                    <h3 className="font-display text-2xl md:text-3xl text-bone mb-4 line-clamp-2 group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="font-body text-sm md:text-base text-steel leading-relaxed mb-8 flex-1">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.technologies.map((tech) => (
                        <TechTag key={tech} label={tech} />
                      ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ x: 4, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.1em] text-bone hover:text-white transition-colors duration-300 group/btn"
                    >
                      <span>View Project</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                      />
                    </motion.button>
                  </div>

                  {/* Hover Border Glow */}
                  <div
                    className={`absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-500 ${
                      hoveredCard === project.id ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${project.borderGlow}, transparent 70%)`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 px-6 md:px-12 lg:px-20"
        >
          <div className="max-w-7xl mx-auto text-center">
            <p className="font-body text-base md:text-lg text-steel mb-6">
              More projects in development.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="font-body text-sm md:text-base text-ember hover:text-orange-400 transition-colors duration-300 inline-flex items-center gap-2"
            >
              Schedule a consultation
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
