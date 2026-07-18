import { useEffect, useRef, useState } from 'react';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 'Technion', label: 'Academic Home' },
    { value: 'Lab', label: 'Environment Focus' },
    { value: 'HW + SW', label: 'Integration Path' },
    { value: '∞', label: 'Long-Term Commitment' },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
    >
      <div
        className="absolute top-1/2 right-0 w-[400px] h-[400px] -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(196, 181, 160, 0.04), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        <div className={`fade-in-up ${isVisible ? 'visible' : ''} mb-16`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="ornate-divider" />
            <span
              className="text-[10px] tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-subtle)' }}
            >
              About
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-[0.02em]"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Who I Am
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-16 items-start">
          <div
            className={`md:col-span-3 fade-in-up ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '200ms' }}
          >
            <p
              className="text-xl md:text-2xl leading-relaxed mb-8"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-text-muted)',
                fontWeight: 300,
              }}
            >
              I'm <span style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Tareq Suliman</span>,
              a Practical Engineering student in Electronics & Embedded Systems at the Technion,
              building toward a long-term career in hardware-software integration and software development.
            </p>
            <p
              className="text-lg leading-relaxed mb-8"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-text-subtle)',
                fontWeight: 300,
              }}
            >
              A tech enthusiast with a solid foundation in electronics and a passion for writing clean,
              efficient code. I thrive in laboratory environments and technical problem-solving — combining
              hands-on hardware work with thoughtful software design.
            </p>
            <p
              className="text-lg leading-relaxed mb-10"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-text-subtle)',
                fontWeight: 300,
              }}
            >
              Known as a dedicated, long-term asset, I'm committed to growing as an engineer who bridges
              the physical and digital worlds — from embedded systems and lab testing to interactive web
              applications and custom automation tools.
            </p>

            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(196, 181, 160, 0.4)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(196, 181, 160, 0.25)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(196, 181, 160, 0.15)' }} />
                <span
                  className="text-[10px] ml-3 tracking-[0.1em]"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-subtle)' }}
                >
                  profile.sh
                </span>
              </div>
              <div
                className="text-sm space-y-2"
                style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}
              >
                <p>
                  <span style={{ color: 'var(--color-accent)' }}>$</span> cat info.txt
                </p>
                <p style={{ color: 'var(--color-text)' }}>
                  🎓 Practical Engineering · Technion
                </p>
                <p style={{ color: 'var(--color-text-subtle)' }}>
                  🔬 Electronics & Embedded Systems
                </p>
                <p style={{ color: 'rgba(160, 196, 175, 0.6)' }}>
                  ✓ Availability: Flexible — evenings, daytime, or student shifts
                </p>
              </div>
            </div>
          </div>

          <div
            className={`md:col-span-2 grid grid-cols-2 gap-4 fade-in-up ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '400ms' }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card p-6 flex flex-col items-center text-center"
              >
                <span
                  className="text-2xl md:text-3xl font-medium gradient-text-warm mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[10px] tracking-[0.15em] uppercase"
                  style={{ color: 'var(--color-text-subtle)', fontFamily: 'var(--font-sans)' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
