"use client";

import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiShadcnui,
  SiTailwindcss,
  SiExpress
} from "react-icons/si";

export default function LogoChain() {
  const frontend = [
    { Icon: FaHtml5, color: "#E34F26" },
    { Icon: FaCss3Alt, color: "#1572B6" },
    { Icon: FaJs, color: "#F7DF1E" },
    { Icon: SiTailwindcss, color: "#06B6D4" },
    { Icon: SiShadcnui, color: "#656161" }
  ];

  const backend = [
    { Icon: FaReact, color: "#61DAFB" },
    { Icon: FaNodeJs, color: "#339933" },
    { Icon: SiNextdotjs, color: "#242323" },
    { Icon: SiMongodb, color: "#47A248" },
    { Icon: SiExpress, color: "#d7d1d1" }
  ];

  const scrollSpeed = 100; // pixels per second

  return (
    <section className="relative min-h-[40vh] md:min-h-[60vh] w-full overflow-hidden">
      <div className="relative z-10 flex flex-col gap-20 py-20">

        {/* FRONTEND → LEFT TO RIGHT */}
        <motion.div
          className="flex gap-16 w-max"
          animate={{ x: ["0%", "-50%"] }}   // move half the container width
          transition={{ repeat: Infinity, repeatType: "loop", ease: "linear", duration: frontend.length * 5 }}
        >
          {/* Duplicate logos for seamless scroll */}
          {[...frontend, ...frontend].map(({ Icon, color }, i) => (
            <Icon key={i} className="text-5xl lg:text-9xl" style={{ color }} />
          ))}
        </motion.div>

        {/* BACKEND → RIGHT TO LEFT */}
        <motion.div
          className="flex gap-16 w-max"
          animate={{ x: ["-40%", "0%"] }} // move half the container width in reverse
          transition={{ repeat: Infinity, repeatType: "loop", ease: "linear", duration: backend.length * 5 }}
        >
          {[...backend, ...backend].map(({ Icon, color }, i) => (
            <Icon key={i} className="text-5xl lg:text-9xl" style={{ color }} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}