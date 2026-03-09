"use client";
import { motion } from "framer-motion";

export default function About() {

  
  return (
    <div className="relative w-full min-h-[50vh]">
      <section className="flex relative z-10 flex-col md:flex-row justify-center items-center gap-12 px-6 min-h-screen w-full">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5, once: false }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="md:w-1/3 flex flex-col items-center md:items-start justify-center w-full"
        >
          <div className="flex items-start gap-4">
            <div className="w-1 h-40 lg:w-1 lg:h-60 bg-[#005ef5] rounded-full animate-pulse shadow-[0_0_10px_#005ef5,0_0_20px_#005ef5,0_0_30px_#005ef5,0_0_40px_#005ef5]"></div>
            <div className="flex flex-col">
              <motion.h1
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-[#005ef5] font-bold text-6xl lg:text-7xl drop-shadow-[0_0_10px_rgba(0,94,245,0.6)]"
              >
                MY
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-[#005ef5] font-bold text-6xl lg:text-7xl drop-shadow-[0_0_10px_rgba(0,94,245,0.6)]"
              >
                STORY
              </motion.h1>
            </div>
          </div>
        </motion.div>

        <div
          className="md:w-2/5 w-full md:h-70 md:overflow-y-auto p-6 scrollbar-hide lg:mt-70"
        >
          <h2 className="text-[#005ef5] font-semibold text-2xl mb-2">Introduction</h2>
          <p className="text-white mb-4">
            I'm a passionate software developer with experience in React, Node.js, and modern web technologies.
          </p>

          <h2 className="text-[#005ef5] font-semibold text-2xl mb-2">Journey</h2>
          <p className="text-white mb-4">
            I started coding when I was in college, exploring web development and building interactive apps.
          </p>

          <h2 className="text-[#005ef5] font-semibold text-2xl mb-2">Skills</h2>
          <p className="text-white mb-4">
            My skills include React, Tailwind CSS, Node.js, Express, MongoDB, and deploying scalable applications.
          </p>

          <h2 className="text-[#005ef5] font-semibold text-2xl mb-2">Hobbies</h2>
          <p className="text-white mb-4">
            Outside coding, I enjoy reading, gaming, and exploring new technologies.
          </p>
        </div>
      </section>
    </div>
  );
}