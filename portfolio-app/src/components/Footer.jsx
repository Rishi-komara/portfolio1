function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white py-10 px-6">

      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* LEFT */}
          <div>

            <h2 className="text-3xl font-bold text-cyan-400 mb-3">
              Rishi.
            </h2>

            <p className="text-slate-400 max-w-md leading-7">
              Full Stack Developer passionate about building
              responsive modern web applications and solving
              real-world problems using technology.
            </p>

          </div>

          {/* RIGHT */}
          <div className="flex gap-5">

            <a
              href="https://github.com/"
              target="_blank"
              className="bg-slate-800 hover:bg-cyan-500 px-5 py-3 rounded-xl transition duration-300"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              className="bg-slate-800 hover:bg-cyan-500 px-5 py-3 rounded-xl transition duration-300"
            >
              LinkedIn
            </a>

            <a
              href="mailto:rishivardhankomara@gmail.com"
              className="bg-slate-800 hover:bg-cyan-500 px-5 py-3 rounded-xl transition duration-300"
            >
              Email
            </a>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">

          <p>
            © 2026 KOMARA RISHIVARDHAN. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;