import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Home = () => {
  return (
   <section
  id="home"
  className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 py-16"
>
  {/* LEFT SIDE */}
  <div className="flex flex-col justify-center gap-6">
    <h1 className="text-4xl md:text-5xl font-bold text-white">
      Hi, I'm <span className="text-blue-300">Your Kishore. . .</span>
    </h1>
    <h2 className="text-xl md:text-2xl text-white">
      Fullstack Developer
    </h2>

    <div className="flex gap-6 text-3xl mt-4">
      <a
        href="https://www.linkedin.com/in/kishore-elayaraja-275391259/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-red-600"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://github.com/Elayarajakishore"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-yellow-300"
      >
        <FaGithub />
      </a>
    </div>
  </div>

  {/* RIGHT SIDE ✅ ADD THIS */}
<div className="w-40 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden border border-blue-300 shadow-lg shadow-blue-500/60">



    <img
      src="/kishore.jpg"
      alt="Kishore"
      className="w-full h-full object-cover"
    />
  </div>
</section>

  );
};

export default Home;
