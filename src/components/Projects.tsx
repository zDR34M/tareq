import { useEffect, useRef, useState, ReactNode } from 'react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  numeral: string;
  status: 'placeholder' | 'live';
  href?: string;
}

const projects: Project[] = [
  {
    title: 'Embedded Systems Lab Work',
    description:
      'Hands-on embedded systems projects from laboratory coursework — microcontroller programming, sensor integration, and hardware debugging in real test environments.',
    tags: ['Embedded', 'C/C++', 'Microcontrollers', 'Lab Work'],
    numeral: 'I',
    status: 'placeholder',
  },
  {
    title: 'Interactive Web Application',
    description:
      'A responsive front-end web application showcasing clean UI design, interactive components, and modern development practices.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'UI/UX'],
    numeral: 'II',
    status: 'placeholder',
  },
  {
    title: 'Chess Tools & Automation',
    description:
      'Custom chess utilities and automation scripts — built for analysis, practice workflows, and personal productivity around the game.',
    tags: ['Python', 'Automation', 'Chess', 'Scripting'],
    numeral: 'III',
    status: 'placeholder',
  },
  {
    title: 'Local Business Digital Solution',
    description:
      'A digital presence and tooling project for a local business — bridging practical web design with real-world client needs.',
    tags: ['Web Design', 'Front-End', 'Business', 'Responsive'],
    numeral: 'IV',
    status: 'placeholder',
  },
  {
    title: 'Electronics Prototyping',
    description:
      'Circuit design and prototyping work combining practical electronics knowledge with systematic testing and documentation.',
    tags: ['Electronics', 'Prototyping', 'Testing', 'Hardware'],
    numeral: 'V',
    status: 'placeholder',
  },
  {
    title: 'Personal Coding Projects',
    description:
      'A collection of personal software experiments — from small utilities to full applications that sharpen problem-solving skills.',
    tags: ['Python', 'C++', 'Git', 'Problem Solving'],
    numeral: 'VI',
    status: 'placeholder',
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const CardWrapper = ({
    project,
    children,
    index,
  }: {
    project: Project;
    children: ReactNode;
    index: number;
  }) => {
    const className = `glass-card p-7 flex flex-col fade-in-up hover:scale-[1.02] transition-transform duration-500 ${isVisible ? 'visible' : ''}`;

    if (project.status === 'live' && project.href) {
      return (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${className} block`}
          style={{ transitionDelay: `${200 + index * 100}ms` }}
        >
          {children}
        </a>
      );
    }

    return (
      <div className={className} style={{ transitionDelay: `${200 + index * 100}ms` }}>
        {children}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 md:py-40 overflow-hidden">
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(138, 155, 174, 0.03), transparent 70%)',
          filter: 'blur(100px)',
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
              Portfolio
            </span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-medium tracking-[0.02em]"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
          >
            Featured Work
          </h2>
          <p
            className="mt-4 max-w-2xl text-lg"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-text-subtle)',
              fontWeight: 300,
            }}
          >
            Project cards spanning embedded systems, web applications, and personal coding work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <CardWrapper key={project.title} project={project} index={i}>
              <div className="flex items-start justify-between mb-5">
                <span
                  className="text-2xl font-light"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--color-accent)',
                    opacity: 0.3,
                  }}
                >
                  {project.numeral}
                </span>
                {project.status === 'placeholder' && (
                  <span
                    className="text-[9px] tracking-[0.15em] uppercase px-2 py-1 border"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--color-text-subtle)',
                      borderColor: 'rgba(196, 181, 160, 0.15)',
                    }}
                  >
                    Coming Soon
                  </span>
                )}
              </div>

              <h3
                className="text-lg font-medium mb-3 tracking-[0.01em]"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
              >
                {project.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-6 flex-1"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-text-subtle)',
                  fontSize: '15px',
                }}
              >
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </CardWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
