function Achievements() {

  const achievements = [

    {
      title: "JNTU Silver Medal",
      description:
        "Achieved University-Level Silver Medal in athletics representing JNTU.",
    },

    {
      title: "Volleyball Player",
      description:
        "Passionate volleyball player with strong teamwork, discipline, and leadership qualities.",
    },

    {
      title: "6-Month Internship",
      description:
        "Completed internship at Apex Planet Solutions gaining professional industry exposure.",
    },

    {
      title: "NPTEL Java Certification",
      description:
        "Successfully completed NPTEL Java Programming Certification with 94% score.",
    },

  ];

  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold mb-4">
            Achievements
          </h1>

          <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full"></div>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

          {achievements.map((item, index) => (

            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl hover:scale-105 transition duration-300"
            >

              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
                {item.title}
              </h2>

              <p className="text-slate-300 leading-7">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Achievements;