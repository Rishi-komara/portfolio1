function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript"],
    },

    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    },

    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js"],
    },

    {
      title: "Database",
      skills: ["MySQL", "MongoDB"],
    },

    {
      title: "Developer Tools",
      skills: ["Git", "GitHub", "VS Code"],
    },

    {
      title: "Computer Science Concepts",
      skills: [
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Software Project Management",
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* SECTION TITLE */}
        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold mb-4">
            Skills
          </h1>

          <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full"></div>

        </div>

        {/* SKILL CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skillCategories.map((category, index) => (

            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300"
            >

              <h2 className="text-2xl font-semibold text-cyan-400 mb-6">
                {category.title}
              </h2>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, i) => (

                  <span
                    key={i}
                    className="bg-slate-700 px-4 py-2 rounded-lg text-sm hover:bg-cyan-500 transition duration-300"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;