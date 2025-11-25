import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HEADER */}
      <header className="p-6 flex justify-between items-center border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold tracking-wide">My Portfolio</h1>
        <nav className="space-x-6 hidden md:block">
          <a href="#home" className="hover:text-gray-400">Home</a>
          <a href="#about" className="hover:text-gray-400">About</a>
          <a href="#projects" className="hover:text-gray-400">Projects</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-5xl font-extrabold">Hi, I'm Rubin</h2>
        <p className="text-gray-400 mt-4 text-lg max-w-xl">
          A passionate developer building modern web applications with React, Laravel, and Angular.
        </p>
        <button className="mt-8 px-8 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-300 transition">
          View My Work
        </button>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <p className="text-gray-400 leading-relaxed text-lg">
          I'm a full-stack developer experienced in building scalable applications.
          I specialize in Laravel, React, and Angular.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-10">Projects</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((p) => (
            <div key={p} className="bg-gray-900 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
              <div className="h-40 bg-gray-800 rounded-xl mb-4"></div>
              <h4 className="text-xl font-semibold mb-2">Project {p}</h4>
              <p className="text-gray-400 text-sm mb-4">
                Short project description goes here.
              </p>
              <button className="px-5 py-2 bg-white text-black rounded-lg font-medium hover:bg-gray-300 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
        <p className="text-gray-400 mb-10">
          Feel free to reach out for collaborations or freelance opportunities.
        </p>
        <a
          href="mailto:yourmail@example.com"
          className="px-8 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-300 transition inline-block"
        >
          Contact Me
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-600 border-t border-gray-800">
        © {new Date().getFullYear()} Rubin — All Rights Reserved.
      </footer>
    </div>
  );
}
