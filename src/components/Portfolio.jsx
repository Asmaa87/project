//Portfolio.jsx
import React, { useEffect } from "react";

export default function Portfolio() {
  const projects = [
    { title: "Guardians of the Galaxy", image: "/projects/project1.jpg" },
    { title: "Fizzi Soda Design", image: "/projects/project2.jpg" },
    { title: "E-Commerce App", image: "/projects/project3.jpg" },
    { title: "Portfolio Website", image: "/projects/project4.jpg" },
  ];

  useEffect(() => {
    const items = document.querySelectorAll(".fade-item");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );
    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <section
      id="portfolio"
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Title */}
      <h2 className="text-4xl font-bold text-green-400 mb-4 tracking-wide drop-shadow-[0_0_8px_#22c55e]">
        Our Portfolio
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl">
        Explore some of our featured projects and creative designs.
      </p>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl">
        {projects.map((project, i) => (
          <div
            key={i}
            className="fade-item opacity-0 scale-90 translate-y-8 transition-all duration-700 ease-out
                       bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-green-700/20
                       hover:border-green-400/60 hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] cursor-pointer"
          >
            <div className="relative group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                <span className="text-green-400 font-semibold text-lg">
                  View Project →
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-green-400">
                {project.title}
              </h3>
              <p className="text-gray-400 mt-1 text-sm">
                Short description or tech stack here.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        className="mt-14 bg-green-400 hover:bg-green-300 text-black font-semibold py-3 px-10 rounded-full 
                   shadow-[0_0_15px_#22c55e] hover:shadow-[0_0_30px_#22c55e] transition-all duration-300"
      >
        More Projects →
      </button>

      {/* Animation Style */}
      <style>
        {`
          .fade-item.show {
            opacity: 1 !important;
            transform: scale(1) translateY(0) !important;
          }
        `}
      </style>
    </section>
  );
}
