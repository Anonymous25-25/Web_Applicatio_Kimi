import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/SectionLabel';
import { TextReveal } from '@/components/TextReveal';
import { SpotlightCard } from '@/components/SpotlightCard';
import { CornerBrackets } from '@/components/CornerBrackets';
import { TechTag } from '@/components/TechTag';
import { services } from '@/data/services';
import { Shield, Lock, Brain, Code, Workflow, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="w-5 h-5" />,
  lock: <Lock className="w-5 h-5" />,
  brain: <Brain className="w-5 h-5" />,
  code: <Code className="w-5 h-5" />,
  workflow: <Workflow className="w-5 h-5" />,
};

export function ServicesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <SectionLabel text="Skills" />
        </motion.div>

        {/* Headline */}
        <div className="mb-12 md:mb-16">
          <TextReveal
            text="A complete craft."
            as="h2"
            className="font-display text-3xl md:text-4xl text-bone"
            delay={0.1}
            staggerDelay={0.04}
          />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <SpotlightCard
                tilt
                className="h-full"
              >
                <div
                  className="relative h-full p-6 rounded-xl border border-white/[0.06] bg-carbon/60 backdrop-blur-sm transition-all duration-400 cursor-default"
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    borderColor:
                      hoveredCard === service.id
                        ? 'rgba(255, 107, 53, 0.2)'
                        : 'rgba(255, 255, 255, 0.06)',
                    boxShadow:
                      hoveredCard === service.id
                        ? '0 0 30px rgba(255, 107, 53, 0.08)'
                        : 'none',
                  }}
                >
                  <CornerBrackets visible={hoveredCard === service.id} />

                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel">
                      {service.index}
                    </span>
                    <span className="text-steel/60">{iconMap[service.icon]}</span>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl text-bone mb-3">{service.title}</h3>
                  <p className="font-body text-sm text-steel leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {service.tags.map((tag) => (
                      <TechTag key={tag} label={tag} />
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ember">
                      Discipline
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 text-steel transition-all duration-300 ${
                        hoveredCard === service.id
                          ? 'translate-x-1 text-ember'
                          : ''
                      }`}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <SpotlightCard className="h-full">
              <div
                className="relative h-full p-6 rounded-xl border border-white/[0.06] bg-carbon/60 backdrop-blur-sm flex flex-col justify-between cursor-pointer group"
                onClick={scrollToContact}
                onMouseEnter={() => setHoveredCard(99)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  borderColor:
                    hoveredCard === 99
                      ? 'rgba(255, 107, 53, 0.2)'
                      : 'rgba(255, 255, 255, 0.06)',
                }}
              >
                <CornerBrackets visible={hoveredCard === 99} />

                <div>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel mb-4 block">
                    Custom scope
                  </span>
                  <h3 className="font-display text-xl text-bone mb-3">
                    Have something else in mind?
                  </h3>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-body text-sm text-ember group-hover:underline">
                    Let's talk
                  </span>
                  <div className="w-10 h-10 rounded-full bg-ember flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-black" />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
