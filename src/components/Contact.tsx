import { useEffect, useRef, useState } from 'react';

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const links = [
    { label: 'GitHub', href: 'https://github.com/zDR34M', symbol: '⟡' },
  ];

  return (
    <section ref={sectionRef} id="contact" className="relative py-28 md:py-40 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(196, 181, 160, 0.03), transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className={`fade-in-up ${isVisible ? 'visible' : ''} mb-12`}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="ornate-divider" />
            <span
              className="text-[10px] tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-subtle)' }}
            >
              Contact
            </span>
            <div className="ornate-divider" style={{ transform: 'scaleX(-1)' }} />
          </div>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-[0.02em]"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Let's Connect
          </h2>
        </div>

        <p
          className={`text-lg md:text-xl leading-relaxed mb-12 fade-in-up ${isVisible ? 'visible' : ''}`}
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-text-muted)',
            fontWeight: 300,
            fontStyle: 'italic',
            transitionDelay: '150ms',
          }}
        >
          Open to opportunities in embedded systems, electronics, and software development.
          Flexible schedule — available for evening, daytime, or structured student shifts.
        </p>

        <div
          className={`flex flex-wrap justify-center gap-4 mb-14 fade-in-up ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '300ms' }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card px-7 py-3.5 flex items-center gap-3 text-sm transition-all duration-500 group"
              style={{
                fontFamily: 'var(--font-sans)',
                color: 'var(--color-text-muted)',
                fontSize: '12px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase' as const,
              }}
            >
              <span
                className="transition-transform duration-500 group-hover:scale-110"
                style={{ color: 'var(--color-accent)', opacity: 0.6 }}
              >
                {link.symbol}
              </span>
              {link.label}
            </a>
          ))}
        </div>

        <div
          className={`fade-in-up ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '450ms' }}
        >
          <a
            href="https://www.linkedin.com/in/tareq-suliman/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 text-xs tracking-[0.2em] uppercase border transition-all duration-500"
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
            Connect on LinkedIn
          </a>
        </div>
      </div>

      <div
        className="mt-28 pt-8 text-center max-w-3xl mx-auto px-6"
        style={{ borderTop: '1px solid var(--color-border)' }}
      >
        <p
          className="text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-subtle)' }}
        >
          © {new Date().getFullYear()} Tareq Suliman
        </p>
      </div>
    </section>
  );
};

export default Contact;
