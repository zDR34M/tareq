const Hero = () => (
  <section id="top" className="page flex min-h-[100svh] flex-col justify-between">
    <nav aria-label="Main" className="-mx-3 flex justify-between py-5 md:justify-start md:gap-6 md:py-7">
      <a href="#about" className="p-3 hover:text-gold">About</a>
      <a href="#projects" className="p-3 hover:text-gold">Projects</a>
      <a href="#contact" className="p-3 hover:text-gold">Contact</a>
    </nav>

    <div className="pb-10 md:pb-[4.5vw]">
      <h1 className="text-[14vw] leading-[0.95] tracking-[-0.04em] md:text-[8vw]">
        Tareq
        <br />
        Suliman
      </h1>
      <p className="mt-6 max-w-[20rem] text-lg md:mt-[2vw]">
        Practical electronics engineering student at the Technion
      </p>
    </div>
  </section>
);

export default Hero;
