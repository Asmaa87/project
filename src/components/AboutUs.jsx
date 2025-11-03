//AboutUs.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const aboutData = [
  {
    title: "Our History",
    text: "Our History:We began with a simple vision: to bridge the gap between theoretical knowledge and practical application. Our journey started in a small classroom, fueled by our passion for teaching programming. Through intensive workshops and mentoring sessions, we have graduated a generation of skilled developers who are now contributing to building the digital future. This is our cherished legacy, the foundation upon which we continue to build.",
    image: "/download.jpg",
    
  },
  {
    title: "Our Mission:",
    text: "Our mission is to build a smarter, more efficient digital world by developing systems based on logical and analytical thinking. We believe that technology is the key to progress, and we are always seeking to provide innovative solutions that empower our clients to achieve their goals and exceed their expectations.",
    image: "/download(1).jpg",
  },
  {
    title: "Our vision:",
    text: "We envision a world where achievements are forged through productive teamwork. We believe our strength lies in uniting our efforts and drawing upon our diverse backgrounds to create a brighter and more inclusive future.",
    image: "images.jpg",
  },
];

export default function AboutUs() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % aboutData.length), 5000);
    return () => clearInterval(t);
  }, []);

  const current = aboutData[index];

  return (
    <section id="about" className="min-h-screen bg-cyber-black text-white flex flex-col items-center justify-center px-6 py-20">
      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold text-cyber-green mb-2 glow">
        About Us
      </motion.h2>

      <p className="text-gray-300 mb-12 max-w-2xl text-center">Learn more about our mission, values, and how we work.</p>

      <div className="flex flex-col md:flex-row items-center md:space-x-12 w-full max-w-5xl">
        <div className="w-full md:w-1/2">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.image}
              src={current.image}
              alt={current.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.8 }}
              className="rounded-xl shadow-neon w-full h-80 object-cover"
            />
          </AnimatePresence>
        </div>

        <div className="w-full md:w-1/2 mt-8 md:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-semibold text-cyber-green mb-4 border-b border-green-700 inline-block">
                {current.title}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">{current.text}</p>

              <button className="bg-cyber-green hover:bg-green-400 text-black font-semibold px-5 py-2 rounded-full neon-border shadow-neon">
                Read More →
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
