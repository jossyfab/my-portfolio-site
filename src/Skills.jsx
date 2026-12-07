const Skills = () => {
  return (
    <section id="skills" className="px-8 py-20">
      <h2 className="text-3xl font-bold mb-8">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4">
        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          HTML
        </span>

        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          CSS
        </span>

        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          JavaScript
        </span>

        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          React
        </span>

        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          Tailwind CSS
        </span>

        <span className="border border-blue-400 text-blue-400 px-5 py-3 rounded-lg font-semibold">
          Git & GitHub
        </span>
      </div>
    </section>
  );
};

export default Skills;