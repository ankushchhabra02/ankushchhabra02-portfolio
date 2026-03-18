"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import Link from "next/link";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";

const Intro = () => {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 pt-8 max-w-[70rem] text-center sm:mb-0 scroll-mt-[100rem]"
    >
      {/* Profile picture with gradient ring */}
      <div className="flex items-center justify-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="profile-ring">
              <Image
                src="/profile.jpeg"
                alt="Ankush Chhabra – Profile Picture"
                width={192}
                height={192}
                quality={95}
                priority={true}
                className="h-28 w-28 rounded-full object-cover"
              />
            </div>
          </motion.div>

          {/* Wave emoji badge */}
          <motion.span
            className="absolute bottom-1 right-1 text-3xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 125,
              delay: 0.2,
              duration: 0.7,
            }}
          >
            👋
          </motion.span>
        </div>
      </div>

      {/* Headline */}
      <motion.h1
        className="mb-4 mt-6 px-4 text-2xl font-bold !leading-[1.4] sm:text-5xl tracking-tight"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Hi, I'm{" "}
        <span className="gradient-text">Ankush Chhabra</span>.
      </motion.h1>

      {/* Sub-headline */}
      <motion.p
        className="mb-10 px-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-[42rem] mx-auto leading-relaxed"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        A{" "}
        <span className="font-semibold text-gray-900 dark:text-white">
          Full-Stack Developer
        </span>{" "}
        specialising in the{" "}
        <span className="font-semibold text-gray-900 dark:text-white">
          MERN stack
        </span>{" "}
        — building{" "}
        <span className="italic">fast, scalable, and user-friendly</span> web
        applications.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 text-base font-semibold"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {/* Primary CTA */}
        <Link
          href="#contact"
          className="btn-primary group px-8 py-3.5 flex items-center gap-2 rounded-full outline-none"
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
          Contact me
          <BsArrowRight className="group-hover:translate-x-1.5 transition-transform" />
        </Link>

        {/* Resume download */}
        <a
          className="btn-secondary group px-8 py-3.5 flex items-center gap-2 rounded-full outline-none text-gray-800 dark:text-white cursor-pointer"
          href="/Resume.pdf"
          download
        >
          Download CV
          <HiDownload className="group-hover:translate-y-1 transition-transform opacity-70" />
        </a>

        {/* Social icon buttons */}
        <a
          className="icon-btn text-[1.2rem] cursor-pointer"
          href="https://www.linkedin.com/in/ankushchhabra02"
          target="_blank"
          aria-label="LinkedIn"
        >
          <BsLinkedin />
        </a>

        <a
          className="icon-btn text-[1.35rem] cursor-pointer"
          href="https://github.com/ankushchhabra02"
          target="_blank"
          aria-label="GitHub"
        >
          <FaGithubSquare />
        </a>
      </motion.div>
    </section>
  );
};

export default Intro;
