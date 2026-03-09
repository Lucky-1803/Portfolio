"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import {
  FaBriefcase,
  FaWhatsapp,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

export default function Contacts() {
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    if (scrollRef.current) {
      e.preventDefault();
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="relative w-full min-h-[50vh]">
      <section className="flex relative z-10 flex-col md:flex-row justify-center items-center gap-12 px-6 min-h-[120vh] w-full">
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
                GET IN
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-[#005ef5] font-bold text-6xl lg:text-7xl drop-shadow-[0_0_10px_rgba(0,94,245,0.6)]"
              >
                TOUCH
              </motion.h1>
            </div>
          </div>
        </motion.div>
        <div className={"md:w-2/5 w-full md:h-80 p-6 lg:mt-10 "}>
          <a
            href="mailto:lucky18032@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <FaEnvelope className="text-2xl" />
            Email
          </a>
          <a
            href="https://www.truelancer.com/freelancer/luckysharma314"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <FaBriefcase className="text-2xl" />
            TRUELANCER
          </a>

          <a
            href="https://freelancer.com/u/luckysharma18"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <img
              src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/freelancer.svg"
              alt="Freelancer"
              width="28"
              style={{ filter: "invert(1)" }}
            />
            FREELANCER
          </a>
          {/* --------------------- */}
          <a
            href="https://linkedin.com/in/lucky-sharma-1a794b346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <FaLinkedinIn className="text-2xl" />
            LinkedIn
          </a>

          <a
            href="https://twitter.com/Lucky_18032"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <FaTwitter className="text-2xl" />
            TWITTER
          </a>

          <a
            href="https://wa.me/917043881413?text=Hi%20Lovekesh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20work%20with%20you."
            target="_blank"
            rel="noopener noreferrer"
            className="text-white py-5 px-10 flex items-center justify-center rounded-xl border-b-2 border-[#005ef5] hover:text-[#005ef5] hover:scale-105 w-[300px] gap-5 transition"
          >
            <FaWhatsapp className="text-2xl" />
            WHATSAPP
          </a>
        </div>
      </section>
    </div>
  );
}
