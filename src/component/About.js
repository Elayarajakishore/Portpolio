import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-16"
    >
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-red-500">
          About Me
        </h2>
        <p className="max-w-3xl text-sm md:text-base text-pink-200/80 leading-relaxed text-justify">

           Aspiring Full Stack Developer with hands-on experience in both the MERN and MEAN stacks, skilled in building responsive, scalable, and user-focused web applications. Passionate about transforming ideas into functional digital solutions by combining clean code, efficient architecture, and modern UI/UX practices.
          Motivated to contribute innovative features and collaborate within a dynamic team environment, while continuously learning emerging technologies. Strong interest in developing high-performance applications that improve user experience, streamline processes, and deliver real-world impact.
        </p>
      </div>
    </section>
  );
};

export default About;
