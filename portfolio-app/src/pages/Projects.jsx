function Projects() {

  const projects = [

    {
      title: "Campus Recruitment Management System",

      description:
        "Developed a web-based Campus Recruitment Management System to simplify and automate the campus hiring process by connecting students and companies on a single platform.",

      technologies: [
        "PHP",
        "MySQL",
        "HTML",
        "JavaScript",
        "AJAX",
        "jQuery",
      ],

      github: "https://github.com",
      live: "#",
    },

    {
      title: "Personal Portfolio Website",

      description:
        "Developing a responsive full-stack personal portfolio website using React.js, Node.js, Express.js, and MongoDB.",

      technologies: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],

      github: "https://github.com",
      live: "#",
    },

    {
      title: "Weather Application",

      description:
        "A responsive weather application that fetches real-time weather data using APIs and displays current weather conditions.",

      technologies: [
        "React.js",
        "JavaScript",
        "API",
        "CSS",
      ],

      github: "https://github.com",
      live: "#",
    },

  ];

  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold mb-4">
            Projects
          </h1>

          <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full"></div>

        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl hover:-translate-y-2 transition duration-300"
            >

              {/* PROJECT TITLE */}
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
                {project.title}
              </h2>

              {/* DESCRIPTION */}
              <p className="text-slate-300 leading-7 mb-6">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-3 mb-8">

                {project.technologies.map((tech, i) => (

                  <span
                    key={i}
                    className="bg-slate-700 px-3 py-2 rounded-lg text-sm hover:bg-cyan-500 transition duration-300"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              {/* BUTTONS */}
<div className="flex gap-4">

  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg font-medium transition duration-300"
  >
    GitHub
  </a>

  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-5 py-2 rounded-lg font-medium transition duration-300"
  >
    Live Demo
  </a>

        </div>


  


              

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;