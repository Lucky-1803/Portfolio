import { motion, useInView } from "framer-motion";
import { useRef } from "react";


const heading = [
  "OPEN FOR",
  "COLLABORATIONS",
  "PROJECTS &",
  "SPONSORSHIP",
];

export default function Footer() {

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative min-h-[50vh] lg:min-h-screen lg:flex lg:mt-30  justify-center items-center overflow-hidden md:gap-30 p-5 w-full">
      <div className="relative z-10  leading-[1.5]">
        {heading.map((line, lineIndex) => (
          <div key={lineIndex}>
            {line.split(" ").map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: lineIndex * 0.4 + index * 0.25,
                  duration: 0.6,
                }}
                className="inline-block text-[40px] lg:text-[80px] mr-3 font-bold drop-shadow-[0_0_20px_rgba(0,94,245,0.9)]"
                style={{
                  color: "#005ef5",
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center w-full justify-center mt-15"><a href="https://wa.me/917043881413?text=Hi%20Lovekesh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20work%20with%20you." target="_blank" rel="noopener noreferrer" className="text-white text-center bg-[#005ef5] py-3 px-10 rounded-4xl font-bold text-2xl hover:bg-blue-500">Let's work <br/>together</a></div>
    </section>
  );
}