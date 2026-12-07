const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[80vh] flex flex-col justify-center px-8"
    >
      <p className="text-lg mb-3">Hello, I'm</p>

      <h1 className="text-5xl md:text-7xl font-bold mb-4">
        Josiah
      </h1>

      <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-blue-400">
        Frontend Developer
      </h2>

      <p className="max-w-2xl text-lg mb-8">
        I build responsive and user-friendly web applications
        using React and modern frontend technologies.
      </p>

      <div className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
        >
          View My Projects
        </a>

        <a
          href="#contact"
          className="border border-white px-6 py-3 rounded-lg font-semibold"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default Hero;