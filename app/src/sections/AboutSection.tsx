import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionLabel } from '@/components/SectionLabel';
import { TextReveal } from '@/components/TextReveal';
import { CountUpStat } from '@/components/CountUpStat';
import { SkillBar } from '@/components/SkillBar';
import { TechTag } from '@/components/TechTag';
import { SpotlightCard } from '@/components/SpotlightCard';
import { stats, skills, techStack } from '@/data/skills';
import { CornerBrackets } from '@/components/CornerBrackets';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [cardHovered, setCardHovered] = useState(false);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <SectionLabel text="About" />
        </motion.div>

        {/* Headline */}
        <div className="mb-12 md:mb-16">
          <TextReveal
            text="Designed end-to-end."
            as="h2"
            className="font-display text-3xl md:text-4xl text-bone mb-2"
            delay={0.1}
            staggerDelay={0.04}
          />
          <TextReveal
            text="Built with intention."
            as="h2"
            className="font-display text-3xl md:text-4xl italic text-ember"
            delay={0.5}
            staggerDelay={0.04}
          />
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left: Profile Card */}
          <motion.div
            className="lg:w-[40%]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <SpotlightCard tilt className="h-full">
              <div
                className="relative bg-carbon rounded-xl border border-white/[0.06] overflow-hidden aspect-[4/5] flex flex-col group"
                onMouseEnter={() => setCardHovered(true)}
                onMouseLeave={() => setCardHovered(false)}
                style={{
                  transition: 'border-color 0.4s ease',
                  borderColor: cardHovered ? 'rgba(255, 107, 53, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                }}
              >
                <CornerBrackets visible={cardHovered} />

                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.04]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                  }}
                />

                {/* Top metadata */}
                <div className="flex justify-between items-center p-5 relative z-10">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel">
                    Profile · 001
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-glow" />
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel">
                      Live
                    </span>
                  </div>
                </div>

                {/* Monogram + gradient glow */}
                <div className="flex-1 flex items-center justify-center relative z-10">
                  <div
                    className="absolute w-[200px] h-[200px] rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                    style={{
                      background: 'radial-gradient(circle, #ff6b35, transparent 60%)',
                      filter: 'blur(30px)',
                    }}
                  />
                  <div className="relative">
                    <span className="font-display text-[8rem] md:text-[10rem] font-normal text-bone leading-none select-none">
                      Y
                    </span>
                    <span className="font-display text-[8rem] md:text-[10rem] font-normal italic text-ember leading-none select-none -ml-6 md:-ml-8">
                      B
                    </span>
                  </div>
                </div>

                {/* Bottom caption */}
                <div className="p-5 border-t border-white/[0.06] relative z-10">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel">
                    Based in Morocco / Open to collaborations · 2024
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Bio + Skills */}
          <div className="lg:w-[60%] flex flex-col gap-8">
            {/* Bio Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="font-body text-sm text-bone/90 leading-relaxed mb-4">
                I'm a cybersecurity engineer specializing in AI-driven security solutions.
                Currently focused on building automated vulnerability scanners, multi-model AI
                orchestration systems, and neural automation pipelines.
              </p>
              <p className="font-body text-sm text-bone/90 leading-relaxed">
                My work sits at the intersection of offensive security, artificial intelligence,
                and automation — turning complex security challenges into intelligent, self-adapting
                defensive systems.
              </p>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-steel mb-4">
                Tech Stack
              </h4>
              <div className="space-y-4">
                {Object.entries(techStack).map(([category, items]) => (
                  <div key={category}>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-steel/70 mb-2 block capitalize">
                      {category}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <TechTag key={item} label={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <CountUpStat
                  key={stat.label}
                  target={stat.target}
                  label={stat.label}
                  suffix={stat.suffix}
                  delay={800 + index * 200}
                />
              ))}
            </motion.div>

            {/* Skill Bars */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="space-y-4"
            >
              <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-steel mb-4">
                Core Strengths
              </h4>
              {skills.map((skill, index) => (
                <SkillBar
                  key={skill.label}
                  label={skill.label}
                  percentage={skill.percentage}
                  delay={0.1 * index}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
