function About() {
  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* SECTION TITLE */}
        <div className="mb-16 text-center">

          <h1 className="text-5xl font-bold mb-4">
            About Me
          </h1>

          <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full"></div>

        </div>

        {/* ABOUT CONTENT */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-3xl font-semibold mb-6 text-cyan-400">
              Who I Am
            </h2>

            <p className="text-slate-300 leading-8 text-lg mb-6">
              I am a passionate Information Technology student
              with strong interest in full-stack web development,
              software engineering, and problem-solving.
            </p>

            <p className="text-slate-300 leading-8 text-lg mb-6">
              Currently pursuing B.Tech in Information Technology
              with a CGPA of 9.12, I continuously work on improving
              my technical and practical development skills.
            </p>

            <p className="text-slate-300 leading-8 text-lg">
              Along with academics, I am also passionate about
              sports and athletics. I achieved a JNTU
              University-Level Silver Medal which strengthened
              my discipline, teamwork, and consistency.
            </p>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* EDUCATION CARD */}
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">

              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
                Education
              </h3>

              <div className="space-y-5">

                <div>
                  <h4 className="text-xl font-semibold">
                    B.Tech — Information Technology
                  </h4>

                  <p className="text-slate-400">
                    VIIT, Visakhapatnam
                  </p>

                  <p className="text-cyan-400">
                    CGPA: 9.12
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold">
                    Diploma Engineering
                  </h4>

                  <p className="text-slate-400">
                    MBTS Government Polytechnic College
                  </p>

                  <p className="text-cyan-400">
                    Percentage: 92%
                  </p>
                </div>

              </div>

            </div>

            {/* INTERNSHIP CARD */}
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">

              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
                Internship Experience
              </h3>

              <p className="text-slate-300 leading-7">
                Completed a 6-month internship at
                Apex Planet Solutions where I gained
                exposure to professional teamwork,
                communication, and practical industry workflows.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;