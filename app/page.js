"use client";
import About from "@/components/About";
// import {Hero} from "@/components/Hero"
import Contacts from "@/components/Contacts";
import Projects from "@/components/Projects";
import Offer from "@/components/Offer";
import Footer from "@/components/Footer";
import LogosChain from "@/components/LogosChain";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiGmail } from "react-icons/si";
import { useRef } from "react";
import Particles from "@/components/Particles";
import { SiFreelancer } from "react-icons/si";
import {
  FaGithub,
  FaTwitter,
  FaLinkedinIn,
  FaFacebook,
  FaUserAlt,
} from "react-icons/fa";
import LastFooter from "@/components/LastFooter";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <Particles
          particleColors={["#ffffff"]}
          particleCount={350}
          particleSpread={5}
          speed={0.1}
          particleBaseSize={120}
          moveParticlesOnHover={false}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>
      <Hero />
      <About />
      <Offer />
      <LogosChain />
      <Projects />
      <Contacts />
      <Footer />
      <LastFooter />
    </main>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const yScroll = useTransform(scrollYProgress, [0, 0.6], [0, 80]);
  return (
    <section
      ref={ref}
      className=" min-h-[90vh] lg:min-h-[95vh] flex flex-col px-4 w-full "
    >
      <div className="flex flex-col items-center justify-center flex-1">
        <motion.h1
          initial={{ opacity: 0, y: -100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-[#005ef5] drop-shadow-[0_0_10px_rgba(0,94,245,0.6)] text-[clamp(2.2rem,9vw,7rem)] font-bold"
        >
          LOVEKESH SHARMA
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-[#005ef5] drop-shadow-[0_0_10px_rgba(0,94,245,0.8)] font-bold text-right lg:w-4/5 md:w-3/5 w-full text-xl lg:text-3xl  mt-4"
        >
          -SOFTWARE DEVELOPER
        </motion.p>
      </div>

      <motion.footer
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          opacity,
          y: yScroll,
        }}
        className="py-6 px-6 text-center text-white  w-full"
      >
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4">
            <a
              href="https://github.com/Lucky-1803"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://contra.com/lucky_sharma_liq3nvo0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <FaUserAlt />
            </a>
            <a
              href="https://linkedin.com/in/lucky-sharma-1a794b346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://facebook.com/profile.php?id=61554692387727"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <FaFacebook />
            </a>
            <a
              href="mailto:lucky18032@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <SiGmail />
            </a>
            <a
              href="https://twitter.com/Lucky_18032"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <FaTwitter />
            </a>
            <a
              href="https://freelancer.com/u/luckysharma18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005ef5] text-4xl"
            >
              <SiFreelancer />
            </a>
          </div>
          <div className="flex gap-6">
            <a
              href="https://wa.me/917043881413?text=Hi%20Lovekesh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20work%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold border p-2 border-[#005ef5] bg-[#005ef5] text-white hover:bg-blue-500 rounded"
            >
              Let's work together
            </a>

            <a
              href="/Resume.pdf"
              download
              className="font-bold border p-2 border-[#005ef5] border-2 text-[#005ef5] hover:border-blue-500 hover:text-blue-500 rounded"
            >
              Download Resume
            </a>
          </div>
        </div>
      </motion.footer>
    </section>
  );
}
