import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, ArrowRight, Linkedin, Github, Instagram } from 'lucide-react';

export function ContactSection() {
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

  const inputClasses =
    'w-full bg-transparent border-b border-white/10 py-3 px-1 font-body text-sm text-bone placeholder-steel focus:border-white focus:outline-none transition-all duration-300';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: '#050505' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* ─── LEFT COLUMN: Brand & Connections ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col justify-center"
        >
          {/* Heading */}
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-bone leading-tight mb-6">
            Let's build the{' '}
            <span className="italic text-ember">future</span>
            <br />
            together.
          </h2>

          {/* Subtext */}
          <p className="font-body text-steel text-sm md:text-base leading-relaxed max-w-md mb-10">
            Available for freelance contracts, red team operations, and
            full-stack cybersecurity automations.
          </p>

          {/* Direct Info */}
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

          {/* Social Grid */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] text-steel hover:text-ember hover:border-ember/30 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] text-steel hover:text-ember hover:border-ember/30 transition-all duration-300"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] text-steel hover:text-ember hover:border-ember/30 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* ─── RIGHT COLUMN: Premium Contact Form ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col justify-center"
        >
          <form onSubmit={handleSubmit} className="space-y-2">
            {/* Full Name */}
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

            {/* Email Address */}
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

            {/* Subject / Project Type */}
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

            {/* Message */}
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

            {/* Submit Button */}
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
    </section>
  );
}
