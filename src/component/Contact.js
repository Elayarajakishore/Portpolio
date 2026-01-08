import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-16"
    >
      <div className="max-w-md w-full bg-zinc-900/40 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-red-500">
          Contact
        </h2>
        <p className="text-sm md:text-base text-pink-200/80 mb-6">
          Feel free to reach out for collaboration, internships, or any queries.
          You can message me directly using this form 👇
        </p>

        {/* ✅ Contact Form */}
        <form
          action="mailto:kishoree708@gmail.com"
          method="POST"
          encType="text/plain"
          className="space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-black/40 text-white border border-pink-500/20 focus:border-pink-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg bg-black/40 text-white border border-pink-500/20 focus:border-pink-500 outline-none"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded-lg bg-black/40 text-white border border-pink-500/20 focus:border-pink-500 outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-400 text-black font-semibold py-3 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
