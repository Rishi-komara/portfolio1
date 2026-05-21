import { useState } from "react";

import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-slate-700 sticky top-0 bg-slate-900/80 backdrop-blur-lg z-50">

      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-cyan-400">
          Rishi<span className="text-white">.</span>
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 text-white font-medium">

          <a
            href="#home"
            className="hover:text-cyan-400 transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-cyan-400 transition duration-300"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-cyan-400 transition duration-300"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 transition duration-300"
          >
            Projects
          </a>

          <a
            href="#achievements"
            className="hover:text-cyan-400 transition duration-300"
          >
            Achievements
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition duration-300"
          >
            Contact
          </a>

        </div>

        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden text-2xl text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <FaTimes /> : <FaBars />}

        </div>

      </nav>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (

        <div className="md:hidden bg-slate-900 border-t border-slate-700 flex flex-col px-6 py-5 gap-5 text-white font-medium">

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>

          <a href="#achievements" onClick={() => setMenuOpen(false)}>
            Achievements
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

        </div>

      )}

    </header>
  );
}

export default Navbar;