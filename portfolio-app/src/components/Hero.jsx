import profile from "../assets/rishi1.png.jpeg";
import resume from "../assets/resume.pdf";
import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white px-6 relative overflow-hidden"
    >

      {/* BACKGROUND GLOW 1 */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

      {/* BACKGROUND GLOW 2 */}
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            KOMARA <br />
            RISHI VARDHAN
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
            Full Stack Developer | IT Student | Athlete
          </h2>

          <p className="text-slate-400 text-lg leading-8 mb-8 max-w-xl">
            Motivated Information Technology student passionate
            about full-stack web development, problem-solving,
            and software engineering using React.js,
            Node.js, JavaScript and MongoDB.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-5">

            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl font-semibold transition duration-300">
              View Projects
            </button>

           <a
  href={resume}
  download
  className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-8 py-3 rounded-xl font-semibold transition duration-300"
>
  Download Resume
</a>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="relative">

            {/* IMAGE GLOW */}
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full"></div>

            {/* PROFILE IMAGE */}
            <img
              src={profile}
              alt="Rishi"
              className="relative w-[350px] h-[350px] object-cover rounded-full border-4 border-cyan-400 shadow-2xl"
            />

          </div>

        </motion.div>

      </div>

    </motion.section>
  );
}

export default Hero;