import React from "react";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen py-16"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-red-500">
          Projects
        </h2>

        <p className="text-sm md:text-base text-pink-200/80 mb-8">
          Here are some of the projects I&apos;ve worked on using MERN .
        </p>

        {/* ✅ GRID 1 / 2 / 3 layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm md:text-base text-pink-100">

          {/* ✅ Foodix */}
          <article className="bg-zinc-900/60 rounded-xl p-5 border border-pink-500/20 shadow-lg hover:shadow-pink-500/30 hover:-translate-y-2 transition-all duration-300">
            <h3 className="font-semibold text-lg md:text-xl mb-2 text-green-300">
              Foodix – Recipe Finder (MERN)
            </h3>
            <p className="mb-2 leading-relaxed">
              Developed a recipe finder application to help users discover and
              explore recipes based on ingredients and preferences, enhancing
              meal planning efficiency.
            </p>
            <p className="mb-2">
              <span className="font-semibold">Tech Stack – </span>
              MongoDB, Express.js, React.js, Node.js, Tailwind CSS, GSAP
            </p>
            <a
              href="https://github.com/Elayarajakishore/Recipe-Finder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline break-all"
            >
              https://github.com/Elayarajakishore/Recipe-Finder
            </a>
          </article>

          {/* ✅ LearnMore */}
          <article className="bg-zinc-900/60 rounded-xl p-5 border border-pink-500/20 shadow-lg hover:shadow-pink-500/30 hover:-translate-y-2 transition-all duration-300">
            <h3 className="font-semibold text-lg md:text-xl mb-2 text-green-300">
              LearnMore – E-learning Platform (MERN)
            </h3>
            <p className="mb-2 leading-relaxed">
              Built an E-learning platform to provide interactive courses,
              quizzes, and progress tracking, enhancing user engagement and
              knowledge retention.
            </p>
            <p className="mb-2">
              <span className="font-semibold">Tech Stack – </span>
              MongoDB, Express.js, React.js, Node.js, Tailwind CSS, GSAP
            </p>
            <a
              href="https://github.com/Elayarajakishore/Language-learning-Tool"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline break-all"
            >
              https://github.com/Elayarajakishore/Language-learning-Tool
            </a>
          </article>

          {/* ✅ Eventx */}
          <article className="bg-zinc-900/60 rounded-xl p-5 border border-pink-500/20 shadow-lg hover:shadow-pink-500/30 hover:-translate-y-2 transition-all duration-300">
            <h3 className="font-semibold text-lg md:text-xl mb-2 text-green-300">
              Eventx – Event details and registrations (MERN)
            </h3>
            <p className="mb-2 leading-relaxed">
              Developed an event details and registration platform to
              facilitate college events across various departments.
            </p>
            <p className="mb-2">
              <span className="font-semibold">Tech Stack – </span>
              MongoDB, Express.js, React.js, Node.js, Tailwind CSS, GSAP
            </p>
            <a
              href="https://github.com/Elayarajakishore/Eventix"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline break-all"
            >
              https://github.com/Elayarajakishore/Eventix
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Projects;
