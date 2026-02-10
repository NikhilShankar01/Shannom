"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PoweringGov() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1612832021556-9deaf5a9b882?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8c2VhcmNofDF8fGFpfGVufDB8fHx8MTY5NzUyNzY2NQ&ixlib=rb-4.0.3&q=80&w=1920')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 max-w-6xl px-6">
        {/* Left: Text Content */}
        <motion.div
          className="md:w-1/2 space-y-6 text-center md:text-left"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white hover:text-indigo-400 transition duration-500">
            Powering Government with AI
          </h2>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
            AI is revolutionizing how governments operate—delivering faster, smarter, 
            and more inclusive services for citizens across India.
          </p>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
            Our solutions bridge information gaps, adapt to local needs, and scale seamlessly 
            across sectors such as healthcare, education, urban management, and citizen services.
          </p>
          <a
            href="#Barriers"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
          >
            Explore Solutions
          </a>
        </motion.div>

        {/* Right: Illustration / Highlight Box */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ x: 50, opacity: 0, scale: 0.8 }}
          whileInView={{ x: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="w-72 h-72 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-500">
            <span className="text-white text-xl font-bold text-center px-6">
              AI for Smarter Governance
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
