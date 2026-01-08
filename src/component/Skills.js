import React from "react";

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center py-16"
    >
      <div className="w-full">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-red-500">
          Skills
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
           <div className="bg-zinc-700/40 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-2 text-green-300">Programming Languages</h3>
            <ul className="space-y-1 text-sm text-pink-200/80">
              <li>C</li>
              <li>Java</li>
            </ul>
          </div>

          <div className="bg-zinc-700/40 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-2 text-green-300">Frontend</h3>
            <ul className="space-y-1 text-sm text-pink-200/80">
              <li>HTML, CSS, JavaScript</li>
              <li>React.js</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>

          <div className="bg-zinc-700/40 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-2 text-green-300">Backend</h3>
            <ul className="space-y-1 text-sm text-pink-200/80">
              <li>Node.js / Express</li>
              <li>REST APIs</li>
            </ul>
          </div>
           <div className="bg-zinc-700/40 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-2 text-green-300">Database</h3>
            <ul className="space-y-1 text-sm text-pink-200/80">
              <li>MongoDB</li>
              <li>SQL</li>
            </ul>
          </div>

          <div className="bg-zinc-700/40 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-2 text-green-300">Tools & Others</h3>
            <ul className="space-y-1 text-sm text-pink-200/80">
              <li>Git & GitHub</li>
              <li>VS Code</li>
              <li>Leadership, Teamwork, Communication</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
