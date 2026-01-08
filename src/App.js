import React, { useState } from "react";
import Home from "./component/Home";
import About from "./component/About";
import Skills from "./component/Skills";
import Projects from "./component/Projects";
import Contact from "./component/Contact";
import "./index.css"; // tailwind styles

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-pink-400">
      {/* Navbar */}
      <header className="sticky top-0 z-20 bg-black backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-end px-3 py-3 sm:px-6 md:px-8">

          {/* Mobile 3 dots button */}
          <div className="sm:hidden">
            <button
              className="text-pink-400 text-3xl"
              onClick={() => setOpen(true)}
            >
              ...
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex gap-6 md:gap-10 lg:gap-12 text-md">
            <a href="#home" className="hover:text-indigo-400">Home</a>
            <a href="#about" className="hover:text-indigo-400">About Me</a>
            <a href="#skills" className="hover:text-indigo-400">Skills</a>
            <a href="#projects" className="hover:text-indigo-400">Projects</a>
            <a href="#contact" className="hover:text-indigo-400">Contact</a>
          </div>
        </nav>
      </header>

      {/* Mobile overlay (click outside to close) */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 sm:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile slide-in menu from right */}
      <div
        className={`fixed top-0 right-0 z-40 h-full w-2/3 max-w-xs bg-black/95 border-l border-pink-500/30 sm:hidden
        transform transition-transform duration-300 ease-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center px-4 py-4">
          <span className="font-semibold">Menu</span>
          <button
            className="text-2xl"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="mt-4 flex flex-col space-y-4 px-6 text-base">
          <a
            href="#home"
            className="hover:text-indigo-400"
            onClick={() => setOpen(false)}
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:text-indigo-400"
            onClick={() => setOpen(false)}
          >
            About Me
          </a>
          <a
            href="#skills"
            className="hover:text-indigo-400"
            onClick={() => setOpen(false)}
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-indigo-400"
            onClick={() => setOpen(false)}
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-indigo-400"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </div>
      </div>

      {/* Sections */}
      <main className="mx-auto max-w-5xl px-4">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
