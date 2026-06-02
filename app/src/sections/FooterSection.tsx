import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, ArrowRight, Linkedin, Github } from 'lucide-react';

export function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inputClasses =
    'w-full bg-transparent border-b border-white/10 py-3 px-1 font-body text-sm text-bone placeholder-steel/60 focus:border-white focus:outline-none transition-all duration-300';

  return (
    <footer ref={sectionRef} className="relative bg-black overflow-hidden">
      {/* Background video (same as Hero) */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />
      </div>

      {/* Subtle gradient mesh blob */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div
          className="absolute w-[500px] h-[500px] -bottom-[20%] -right-[5%] opacity-10"
          style={{
            background: 'radial-gradient(circle, #ff6b35, #cc5500)',
            filter: 'blur(120px)',
            animation: 'morphBlob 20s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 max-w-[1400px] mx-auto px-6 md:px-10">
          {/* ─── LEFT COLUMN: Brand & Connections ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-bone leading-tight mb-6">
              Let's build the{' '}
              <span className="italic text-ember">future</span>
              <br />
              together.
            </h2>

            <p className="font-body text-steel text-sm md:text-base leading-relaxed max-w-md mb-10">
              Available for freelance contracts, red team operations, and
              full-stack cybersecurity automations.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-ember" />
                <a
                  href="mailto:black1black234b@gmail.com"
                  className="font-body text-sm text-bone hover:text-ember transition-colors duration-300"
                >
                  black1black234b@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-ember" />
                <span className="font-body text-sm text-bone">
                  Sidi Kacem, Morocco
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: 'https://linkedin.com' },
                { icon: Github, href: 'https://github.com' },
                {
                  icon: ({ className }: { className?: string }) => (
                    <svg
                      className={className}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                  href: 'https://instagram.com',
                },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] text-steel hover:text-ember hover:border-ember/30 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ─── RIGHT COLUMN: Contact Form ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col justify-center"
          >
            <form onSubmit={handleSubmit} className="space-y-2">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel mb-1"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel mb-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClasses}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel mb-1"
                >
                  Subject / Project Type
                </label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Red Team Engagement"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-steel mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClasses} resize-none`}
                  required
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="group relative inline-flex items-center gap-2 rounded-full py-4 px-8 font-body text-sm font-medium text-black bg-bone overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] cursor-pointer"
                >
                  <span className="relative z-10">
                    {submitted ? 'Message Sent!' : 'Send Message'}
                  </span>
                  {!submitted && (
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-r from-ember via-ember-glow to-ember opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* ─── BOTTOM BAR ─── */}
      <div className="relative z-10 border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-steel font-mono text-[0.6rem] uppercase tracking-[0.08em]">
              <span>© 2024 Youness Boussedari</span>
              <span className="hidden md:inline">·</span>
              <span className="hidden md:inline">All rights reserved</span>
            </div>

            <div className="flex items-center gap-4 text-steel font-mono text-[0.6rem] uppercase tracking-[0.08em]">
              <button className="hover:text-bone transition-colors cursor-pointer">Privacy</button>
              <span>·</span>
              <button className="hover:text-bone transition-colors cursor-pointer">Imprint</button>
              <span>·</span>
              <button
                onClick={scrollToTop}
                className="hover:text-ember transition-colors cursor-pointer"
              >
                Back to top ↑
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-steel font-mono text-[0.6rem] uppercase tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-glow" />
              <span>Built with care</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
