import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TextReveal } from '@/components/TextReveal';
import { MagneticButton } from '@/components/MagneticButton';
import { CountUpStat } from '@/components/CountUpStat';

const TECH_ICONS = [
  { name: 'Python', emoji: '🐍', color: '#3776AB' },
  { name: 'Nmap', emoji: '🌐', color: '#4ADE80' },
  { name: 'Burp Suite', emoji: '🕵️', color: '#FF6C37' },
  { name: 'Metasploit', emoji: '💥', color: '#E0115F' },
  { name: 'Wireshark', emoji: '📡', color: '#009639' },
  { name: 'Kali', emoji: '⚡', color: '#557C94' },
  { name: 'Docker', emoji: '🐳', color: '#0db7ed' },
  { name: 'Git', emoji: '🔀', color: '#F05032' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax on avatar
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Canvas particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; hue: number;
    }[] = [];

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    const createParticles = () => {
      particles = [];
      const count = Math.min(50, Math.floor(window.innerWidth / 20));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.3 + 0.05,
          hue: Math.random() > 0.5 ? 17 : 245,
        });
      }
    };
    createParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my } = mouseRef.current;

      particles.forEach((p) => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400) {
          const dist = Math.sqrt(distSq);
          const force = (180 - dist) / 180;
          p.x -= dx * force * 0.015;
          p.y -= dy * force * 0.015;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!animId) animate();
      } else {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null!;
        }
      }
    });
    observer.observe(sectionRef.current!);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      {/* Gradient mesh blobs */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] -top-[15%] -left-[5%] opacity-20"
          style={{
            background: 'radial-gradient(circle, #ff6b35, #cc5500)',
            filter: 'blur(120px)',
            borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%',
            animation: 'morphBlob 18s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-[450px] h-[450px] top-[60%] -right-[10%] opacity-15"
          style={{
            background: 'radial-gradient(circle, #ff8c5a, #ff6b35)',
            filter: 'blur(100px)',
            borderRadius: '58% 42% 30% 70% / 55% 30% 70% 45%',
            animation: 'morphBlob 22s ease-in-out infinite reverse',
          }}
        />
        <div
          className="absolute w-[350px] h-[350px] bottom-[10%] left-[30%] opacity-10"
          style={{
            background: 'radial-gradient(circle, #ffffff, #8a8a8a)',
            filter: 'blur(90px)',
            borderRadius: '30% 70% 58% 42% / 70% 55% 45% 30%',
            animation: 'morphBlob 25s ease-in-out infinite',
          }}
        />
      </div>

      {/* Canvas Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[2] pointer-events-none"
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left: Text Content */}
          <div className="flex-1 max-w-xl">
            {/* Metadata Strip */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-steel">
                Youness Boussedari · BlackSide Security | 2024–2025 Index | Designed · Built · Secured
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              className="font-body text-sm text-steel mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              — Offensive Security Specialist · Penetration Tester · Red Team Operator
            </motion.p>

            {/* Headline */}
            <div className="mb-6">
              <TextReveal
                text="Offensive Security."
                as="h1"
                className="font-display text-4xl md:text-5xl lg:text-[4rem] font-normal text-bone leading-[1.05]"
                delay={0.5}
                staggerDelay={0.04}
              />
              <TextReveal
                text="Real-World Defense."
                as="h1"
                className="font-display text-4xl md:text-5xl lg:text-[4rem] font-normal italic text-ember leading-[1.05]"
                delay={0.8}
                staggerDelay={0.04}
              />
            </div>

            {/* Subtitle */}
            <motion.p
              className="font-body text-sm text-steel leading-relaxed max-w-lg mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              Helping organizations identify, validate, and remediate critical security vulnerabilities
              through professional penetration testing, offensive security methodologies, and
              risk-based security assessments.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7 }}
            >
              <MagneticButton variant="primary" href="#contact">
                Request Security Assessment
              </MagneticButton>
              <MagneticButton variant="ghost" href="#contact">
                Schedule Consultation
              </MagneticButton>
              <MagneticButton variant="ghost" href="#contact">
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.9 }}
            >
              <CountUpStat target={30} label="Labs Completed" suffix="+" delay={200} />
              <CountUpStat target={20} label="Security Projects" suffix="+" delay={400} />
              <CountUpStat target={24} label="Vulnerabilities Discovered" suffix="+" delay={600} />
            </motion.div>
          </div>

          {/* Right: Avatar with Floating Tech */}
          <motion.div
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div
              ref={avatarRef}
              className="relative w-[280px] h-[380px] md:w-[350px] md:h-[480px] lg:w-[400px] lg:h-[550px]"
              style={{
                transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              {/* Glow behind avatar */}
              <div
                className="absolute inset-0 -z-10 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255, 107, 53, 0.15) 0%, transparent 60%)',
                  filter: 'blur(40px)',
                  transform: 'scale(1.2)',
                }}
              />

              {/* Orbit ring */}
              <div
                className="absolute inset-[-30px] rounded-full border border-white/[0.06] opacity-50"
                style={{ animation: 'spin 20s linear infinite' }}
              >
                <div
                  className="absolute w-[10px] h-[10px] rounded-full top-0 left-1/2 -translate-x-1/2"
                  style={{ background: '#ff6b35', boxShadow: '0 0 15px rgba(255,107,53,0.5)' }}
                />
                <div
                  className="absolute w-[8px] h-[8px] rounded-full bottom-[10%] right-0"
                  style={{ background: '#5a9fd4', boxShadow: '0 0 15px rgba(90,159,212,0.5)' }}
                />
                <div
                  className="absolute w-[8px] h-[8px] rounded-full bottom-[10%] left-0"
                  style={{ background: '#ff8c5a', boxShadow: '0 0 15px rgba(255,140,90,0.5)' }}
                />
              </div>

              {/* Avatar Image */}
              <img
                src="/hero-dev.png"
                alt="Youness Boussedari - Cybersecurity Engineer at workstation"
                className="w-full h-full object-contain drop-shadow-2xl relative z-[2]"
                style={{
                  maskImage: 'radial-gradient(ellipse 100% 85% at 50% 50%, black 60%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 100% 85% at 50% 50%, black 60%, transparent 100%)',
                }}
              />

              {/* Floating Tech Icons */}
              <div className="absolute inset-0 z-[5] pointer-events-none">
                {TECH_ICONS.map((tech, i) => {
                  const angle = (Math.PI * 2 * i) / TECH_ICONS.length - Math.PI / 2;
                  const radius = 180;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <motion.div
                      key={tech.name}
                      className="absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap text-[0.7rem] font-semibold"
                      style={{
                        top: `calc(50% + ${y}px)`,
                        left: `calc(50% + ${x}px)`,
                        transform: 'translate(-50%, -50%)',
                        background: 'rgba(18, 18, 18, 0.75)',
                        border: `1px solid ${tech.color}44`,
                        backdropFilter: 'blur(8px)',
                        color: '#f5f5f5',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 1.5 + i * 0.1 }}
                    >
                      <span className="text-sm">{tech.emoji}</span>
                      {tech.name}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.5 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
          <div className="w-[22px] h-[36px] rounded-[11px] border-2 border-ember/70 relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[3px] h-[6px] rounded-full bg-ember animate-scroll-dot" />
        </div>
        <span className="text-[0.55rem] tracking-[0.2em] uppercase text-steel/60 font-medium">
          Scroll
        </span>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-[3]" />
    </section>
  );
}
