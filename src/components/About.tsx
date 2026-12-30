import { skills } from '../content';

const About = () => (
  <section id="about" className="about">
    <div className="about-pin page">
      <div data-step className="about-step max-w-[34rem] pr-6 md:max-w-[44vw]">
        <h2 className="sr-only">About</h2>
        <p className="big font-light [font-stretch:112%]">
          In the lab I program microcontrollers and debug circuits. At home I write bots, chess tools and websites
          for local businesses.
        </p>
      </div>
      {skills.map((skill) => (
        <div key={skill.title} data-step className="about-step max-w-[26rem] pr-6">
          <h3 className="big">{skill.title}</h3>
          <p className="mt-4 text-lg text-sage">{skill.items}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
