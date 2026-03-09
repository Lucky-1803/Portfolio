"use client";
import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaTwitter,
  FaLinkedinIn,
  FaFacebook,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function LastFooter() {
  return (
    <section className="min-w-[20vw] h-[15vh] border-t-2 border-[#005ef5] m-10 flex flex-col items-center md:justify-between gap-5 md:flex-row p-2">
      <div className="flex gap-4 mt-5 md:mt-0  lg:gap-5 ">
        <a
          href="https://github.com/Lucky-1803"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <FaGithub />
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://instagram.com/lucky_s1802"
          className="text-[#005ef5] text-3xl"
        >
          <FaInstagram />
        </a>
        <a
          href="https://linkedin.com/in/lucky-sharma-1a794b346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <FaLinkedinIn />
        </a>
        <a
          href="https://facebook.com/profile.php?id=61554692387727"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <FaFacebook />
        </a>
        <a
          href="mailto:lucky18032@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <SiGmail />
        </a>
        <a
          href="https://twitter.com/Lucky_18032"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <FaTwitter />
        </a>
        <a
          href="https://wa.me/917043881413?text=Hi%20Lovekesh,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20work%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#005ef5] text-3xl"
        >
          <FaWhatsapp />
        </a>
      </div>
      <div>
        <p className="text-[#005ef5] text-xl font-bold">© Lovekesh Sharma</p>
      </div>
    </section>
  );
}
