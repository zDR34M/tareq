import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Hardware & Embedded',
    symbol: '⚡',
    skills: [
      { name: 'Embedded Systems', level: 80 },
      { name: 'Electronics Practical Engineering', level: 85 },
      { name: 'Laboratory Testing & Operations', level: 85 },
      { name: 'C/C++ for Embedded Applications', level: 75 },
    ],
  },
  {
    title: 'Software & Programming',
    symbol: '💻',
    skills: [
      { name: 'Python (Foundational)', level: 75 },
      { name: 'Front-End Web Design', level: 80 },
      { name: 'Interactive Web Applications', level: 75 },
      { name: 'Clean, Efficient Code Practices', level: 85 },
    ],
  },
  {
    title: 'Special Interests',
    symbol: '♟',
    skills: [
      { name: 'Custom Chess Tools & Automation', level: 70 },
      { name: 'Interactive Web Experiences', level: 80 },
      { name: 'Local Business Digital Solutions', level: 75 },
      { name: 'Hardware-Software Integration', level: 80 },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative py-28 md:py-40 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 w-[600px] h-[300px] -translate-x-1/2 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(196, 181, 160, 0.03), transparent 70%)',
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
              Expertise
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-[0.02em]"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Technical Core Competencies
          </h2>
          <p
            className="mt-4 max-w-2xl text-lg"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-text-subtle)',
              fontWeight: 300,
            }}
          >
            A balanced skill set spanning hardware foundations and software craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={`glass-card p-7 fade-in-up ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${200 + catIdx * 120}ms` }}
            >
              <div className="flex items-center gap-4 mb-7">
                <span
                  className="text-lg"
                  style={{ color: 'var(--color-accent)', opacity: 0.8 }}
                >
                  {category.symbol}
                </span>
                <h3
                  className="text-xs font-medium tracking-[0.08em] uppercase"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
                >
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[12px] tracking-[0.05em]"
                        style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}
                      >
                        {skill.name}
                      </span>
                      <span
                        className="text-[10px] tracking-[0.1em]"
                        style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-subtle)' }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="h-[2px] overflow-hidden"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      <div
                        className="h-full transition-all duration-[1.8s] ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-cold))',
                          opacity: 0.6,
                          transitionDelay: `${400 + catIdx * 150 + skillIdx * 80}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-10 flex flex-wrap gap-3 justify-center fade-in-up ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '600ms' }}
        >
          {[
            'Embedded Systems',
            'Electronics',
            'Python',
            'C/C++',
            'Web Design',
            'Lab Testing',
            'Chess Automation',
            'React',
          ].map((tag) => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
