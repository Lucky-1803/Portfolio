"use client";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Projects() {
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    if (scrollRef.current) {
      e.preventDefault();
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="relative w-full min-h-[50vh]">

      <section className="flex relative z-10 flex-col md:flex-row justify-center items-center gap-12 px-6 min-h-screen w-full">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5, once: false }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="md:w-1/3 flex flex-col items-center md:items-start justify-center"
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
                WORK
              </motion.h1>
            </div>
          </div>
        </motion.div>
        <div className={"md:w-2/5 w-full md:h-70 p-6 lg:mt-80 "}>
          <p className="text-white mb-4 text-xl">
           My work spans frontend technologies like  <span className="text-blue-500"> React</span>,<span className="text-blue-500"> Tailwind CSS</span>,<span className="text-blue-500"> ShadCN</span> and , as well as backend solutions using <span className="text-blue-500">Node.js</span>,<span className="text-blue-500">Express</span>, <span className="text-blue-500"> Next.js</span>, and <span className="text-blue-500"> MongoDB</span>. I focus on creating responsive, user-friendly interfaces while ensuring optimal performance and clean, maintainable code.
          </p>
        </div>
      </section>
    </div>
  );
}
