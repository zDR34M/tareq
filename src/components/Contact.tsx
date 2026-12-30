import { links } from '../content';

const Contact = () => (
  <section id="contact" className="page flex min-h-[100svh] flex-col justify-end">
    <div className="pb-14 md:pb-[9vw]">
      <h2 className="text-[11vw] leading-none tracking-[-0.035em] md:text-[5.6vw]">Hire me</h2>
      <p className="mt-6 max-w-[25rem] text-lg">
        I'm looking for work in embedded systems, electronics or software. Evenings, days and student shifts all suit me.
      </p>
      <p className="mt-7 flex gap-8 text-lg">
        <a href={links.linkedin} className="link">Message me on LinkedIn</a>
        <a href={links.github} className="link">GitHub</a>
      </p>
    </div>
    <footer className="flex justify-between pb-6 text-sage">
      <p>© {new Date().getFullYear()} Tareq Suliman</p>
      <a href="#top" className="hover:text-gold">Back to top</a>
    </footer>
  </section>
);

export default Contact;
