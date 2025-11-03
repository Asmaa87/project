// src/components/Navbar.jsx
import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, type: "spring", stiffness: 90 }}
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[92%] bg-gradient-to-r from-black/50 to-green-600/50 backdrop-blur-md border border-green-800/10 shadow-neon rounded-2xl"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain rounded-full shadow-neon" />
          <span className="text-white font-bold text-lg glow">Code</span>
        </div>

        <div className="flex items-center space-x-6">
          <ul className="hidden md:flex space-x-4 text-white">
            {[
              { name: "Home", link: "#home" },
              { name: "AboutUs", link: "#about" },
              { name: "Services", link: "#services" },
              { name: "Portfolio", link: "#portfolio" },
            ].map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  className="cursor-pointer px-3 py-2 rounded-md hover:text-cyber-green transition-colors"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <button className="hidden md:inline-flex items-center gap-2 bg-cyber-green text-black font-semibold py-2 px-4 rounded-lg neon-border shadow-neon">
            Sign Up
          </button>

          {/* Mobile menu button (اختياري) */}
          <button className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/8">
            <span className="sr-only">Open menu</span>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
