import { useState, useEffect, useRef } from 'react';

const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [navScrolled, setNavScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  const roles = [
    'Practical Engineering Student',
    'Electronics & Embedded Systems',
    'Hardware-Software Integrator',
    'Software Developer',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Initial reveal animation
  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setTypedText(currentRole.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
          if (charIndex + 1 === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2200);
          }
        } else {
          setTypedText(currentRole.slice(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 35 : 70
    );
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  // Mobile menu
  useEffect(() => {
    if (isMobileMenuOpen) {
      const timer = setTimeout(() => setShowLinks(true), 150);
      return () => clearTimeout(timer);
    } else {
      setShowLinks(false);
    }
  }, [isMobileMenuOpen]);

  // Navbar scroll
  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Projects', 'Skills', 'Contact'];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Hero Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          animation: 'heroBreath 20s ease-in-out infinite',
        }}
      >
        <img
          src="/images/hero-bg.png"
          alt=""
          className="w-full h-full object-cover object-top"
          style={{ filter: 'brightness(0.55) contrast(1.1)' }}
        />
      </div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(to bottom, 
              rgba(8,7,11,0.4) 0%, 
              rgba(8,7,11,0.1) 30%, 
              rgba(8,7,11,0.2) 60%, 
              rgba(8,7,11,0.95) 100%
            )
          `,
        }}
      />
      <div className="absolute inset-0 z-[1] vignette" />

      {/* Dust particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full z-[2]"
          style={{
            width: Math.random() * 2 + 0.5,
            height: Math.random() * 2 + 0.5,
            background: `rgba(200, 190, 175, ${0.2 + Math.random() * 0.3})`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `dustFloat ${6 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 8}s`,
          }}
        />
      ))}

      {/* Fixed Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 transition-all duration-700 ${
          navScrolled
            ? 'py-3 bg-[#08070b]/85 backdrop-blur-2xl border-b border-white/[0.04]'
            : ''
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          className="tracking-[0.3em] uppercase text-sm"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-accent)' }}
        >
          Tareq Suliman
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.2em] uppercase transition-colors duration-500 relative group"
              style={{
                fontFamily: 'var(--font-sans)',
                color: 'var(--color-text-muted)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              {item}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-500 group-hover:w-full"
                style={{ background: 'var(--color-accent)' }}
              />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="text-xs tracking-[0.2em] uppercase px-6 py-2.5 border transition-all duration-500 inline-block"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-accent)',
              borderColor: 'rgba(196, 181, 160, 0.25)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(196, 181, 160, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.25)';
            }}
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden relative z-50">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-px w-6 transition-all duration-500"
                style={{
                  background: 'var(--color-accent)',
                  transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
                  ...(i === 0 && {
                    transform: isMobileMenuOpen ? 'rotate(45deg) translate(0, 7px)' : 'none',
                  }),
                  ...(i === 1 && {
                    opacity: isMobileMenuOpen ? 0 : 1,
                    transform: isMobileMenuOpen ? 'scale(0)' : 'scale(1)',
                  }),
                  ...(i === 2 && {
                    transform: isMobileMenuOpen ? 'rotate(-45deg) translate(0, -7px)' : 'none',
                  }),
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-[85%] max-w-[340px] transform border-l transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
        style={{
          background: 'rgba(8, 7, 11, 0.97)',
          backdropFilter: 'blur(30px)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex h-full flex-col justify-center px-10">
          <div className="flex flex-col gap-8">
            {navLinks.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xl tracking-[0.15em] uppercase transition-all duration-600"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-text-muted)',
                  opacity: showLinks ? 1 : 0,
                  transform: showLinks ? 'translateX(0)' : 'translateX(20px)',
                  transitionDelay: `${index * 75}ms`,
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="ornate-divider mt-4" style={{ opacity: showLinks ? 0.4 : 0, transition: 'opacity 0.5s', transitionDelay: '300ms' }} />
            <a
              href="#contact"
              className="self-start text-xs tracking-[0.2em] uppercase px-8 py-3 border transition-all duration-500"
              style={{
                fontFamily: 'var(--font-sans)',
                color: 'var(--color-accent)',
                borderColor: 'rgba(196, 181, 160, 0.25)',
                opacity: showLinks ? 1 : 0,
                transform: showLinks ? 'translateX(0)' : 'translateX(20px)',
                transitionDelay: '350ms',
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto mt-16">
        {/* Ornamental element */}
        <div
          className="mb-8 flex items-center gap-4"
          style={{
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
          }}
        >
          <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--color-accent))' }} />
          <span
            className="text-[10px] tracking-[0.4em] uppercase"
            style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-subtle)' }}
          >
            Technion · Electronics & Embedded Systems
          </span>
          <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, var(--color-accent), transparent)' }} />
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.04em] leading-[1.05]"
          style={{
            fontFamily: 'var(--font-display)',
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.5s',
          }}
        >
          <span className="gradient-text text-glow">Tareq Suliman</span>
        </h1>

        <p
          className="mt-5 max-w-2xl text-base md:text-lg tracking-[0.04em] leading-relaxed"
          style={{
            fontFamily: 'var(--font-sans)',
            color: 'var(--color-text-muted)',
            fontWeight: 400,
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.65s',
          }}
        >
          Practical Engineering Student in Electronics & Embedded Systems at the Technion
        </p>

        {/* Typed role */}
        <div
          className="mt-6 h-8 flex items-center justify-center"
          style={{
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.8s',
          }}
        >
          <span
            className="text-base md:text-lg tracking-[0.1em]"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', fontSize: '13px' }}
          >
            {'> '}
            {typedText}
            <span className="cursor-blink" style={{ color: 'var(--color-accent)' }}>|</span>
          </span>
        </div>

        {/* Description */}
        <p
          className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-text-muted)',
            fontWeight: 300,
            fontStyle: 'italic',
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 1s',
          }}
        >
          Dedicated to building a long-term career in hardware-software integration and software development.
          Combines a solid foundation in electronics with a passion for writing clean, efficient code.
          Thrives in laboratory environments and technical problem-solving.
        </p>

        {/* CTA Buttons */}
        <div
          className="mt-10 flex flex-wrap gap-5 justify-center"
          style={{
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 1.2s',
          }}
        >
          <a
            href="#projects"
            className="px-10 py-4 text-xs tracking-[0.2em] uppercase border transition-all duration-500"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-bg)',
              background: 'var(--color-accent)',
              borderColor: 'var(--color-accent)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--color-accent)';
              e.currentTarget.style.color = 'var(--color-bg)';
            }}
          >
            View My Work
          </a>
          <a
            href="#about"
            className="px-10 py-4 text-xs tracking-[0.2em] uppercase border transition-all duration-500"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-text-muted)',
              borderColor: 'rgba(196, 181, 160, 0.2)',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.5)';
              e.currentTarget.style.color = 'var(--color-text)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.2)';
              e.currentTarget.style.color = 'var(--color-text-muted)';
            }}
          >
            Learn More
          </a>
        </div>

        {/* Social Links */}
        <div
          className="mt-8 flex flex-wrap gap-4 justify-center"
          style={{
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 1.35s',
          }}
        >
          <a
            href="https://www.linkedin.com/in/tareq-suliman/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase border transition-all duration-500"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-text-muted)',
              borderColor: 'rgba(196, 181, 160, 0.15)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.4)';
              e.currentTarget.style.color = 'var(--color-text)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.15)';
              e.currentTarget.style.color = 'var(--color-text-muted)';
            }}
          >
            <span style={{ color: 'var(--color-accent)', opacity: 0.7 }}>◆</span>
            LinkedIn
          </a>
          <a
            href="https://github.com/zDR34M"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase border transition-all duration-500"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-text-muted)',
              borderColor: 'rgba(196, 181, 160, 0.15)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.4)';
              e.currentTarget.style.color = 'var(--color-text)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(196, 181, 160, 0.15)';
              e.currentTarget.style.color = 'var(--color-text-muted)';
            }}
          >
            <span style={{ color: 'var(--color-accent)', opacity: 0.7 }}>⟡</span>
            GitHub
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
        style={{
          opacity: heroLoaded ? 1 : 0,
          transition: 'opacity 1.5s ease 2s',
        }}
      >
        <span
          className="text-[9px] uppercase tracking-[0.4em]"
          style={{ color: 'var(--color-text-subtle)' }}
        >
          Scroll
        </span>
        <div
          className="w-[1px] h-10"
          style={{
            background: 'linear-gradient(to bottom, var(--color-accent), transparent)',
            opacity: 0.3,
          }}
        />
      </div>
    </section>
  );
};

export default Hero;
