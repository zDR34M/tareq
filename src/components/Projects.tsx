import { projects } from '../content';

const Projects = () => (
  <section id="projects" className="page py-[18vh]">
    <h2 className="sr-only">Projects</h2>
    <ul className="space-y-[max(5.5rem,17vh)]">
      {projects.map((project) => (
        <li key={project.title}>
          <h3 data-title className="project-title">{project.title}</h3>
          <div className="mt-5 max-w-[30rem]">
            <p>{project.description}</p>
            <p className="mt-2 text-sage">{project.tools.join(', ')}</p>
            <p className="mt-4 flex gap-7">
              <a href={project.code} className="link">
                Read the code<span className="sr-only"> for {project.title}</span>
              </a>
              {project.demo && (
                <a href={project.demo} className="link">
                  Open the demo<span className="sr-only"> of {project.title}</span>
                </a>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
