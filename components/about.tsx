"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaUserGraduate,
  FaProjectDiagram,
  FaLaptopCode,
} from "react-icons/fa";
import {
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiSocketdotio,
  SiRazorpay,
} from "react-icons/si";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";

const techStack = [
  { icon: <FaReact className="text-sky-400" />, label: "React" },
  { icon: <SiNextdotjs className="text-black dark:text-white" />, label: "Next.js" },
  { icon: <FaNodeJs className="text-green-500" />, label: "Node.js" },
  { icon: <SiMongodb className="text-emerald-500" />, label: "MongoDB" },
  { icon: <SiTypescript className="text-blue-500" />, label: "TypeScript" },
  { icon: <SiTailwindcss className="text-cyan-400" />, label: "Tailwind" },
  { icon: <FaGitAlt className="text-orange-500" />, label: "Git" },
];

const timeline = [
  {
    icon: <FaUserGraduate className="text-indigo-500" />,
    title: "Education",
    desc: (
      <>
        B.Tech in{" "}
        <span className="font-semibold">Computer Science</span>
        {" "}— where I discovered and honed my passion for full-stack development.
      </>
    ),
  },
  {
    icon: <FaProjectDiagram className="text-purple-500" />,
    title: "Projects",
    desc: (
      <>
        Built <span className="font-semibold">Yappr</span>{" "}
        <SiSocketdotio className="inline text-gray-500 text-xs" /> (real-time
        chat) and{" "}
        <span className="font-semibold">LaxmiChitFund</span>{" "}
        <SiRazorpay className="inline text-blue-500 text-xs" /> (crowdfunding
        platform) with a focus on performance & usability.
      </>
    ),
  },
  {
    icon: <FaLaptopCode className="text-pink-500" />,
    title: "Today",
    desc: (
      <>
        Solving <span className="font-semibold">DSA problems</span>, exploring{" "}
        <span className="font-semibold">new technologies</span>, and actively
        seeking <span className="font-semibold">SDE opportunities</span>.
      </>
    ),
  },
];

const About = () => {
  const { ref } = useSectionInView("About", 0.3);

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[65rem] text-center leading-8 sm:mb-40 scroll-mt-28 px-4"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      id="about"
    >
      <SectionHeading>About Me</SectionHeading>

      {/* Bio paragraphs */}
      <div className="space-y-4 text-gray-700 dark:text-gray-300 text-base leading-relaxed max-w-[52rem] mx-auto mb-10">
        <p>
          Hi! I'm{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            Ankush Chhabra
          </span>
          , a{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            Full-Stack Developer
          </span>{" "}
          with hands-on experience building{" "}
          <span className="italic">scalable, performant, and user-friendly</span>{" "}
          applications. During my{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            6-month internship at ExpertBuddy
          </span>
          , I worked on{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            SEO optimisation (SSR)
          </span>
          ,{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            real-time systems with sockets
          </span>
          , and achieved{" "}
          <span className="gradient-text font-bold">90+ Lighthouse scores</span>{" "}
          while building a scalable group lessons booking system.
        </p>
        <p>
          I've solved{" "}
          <span className="gradient-text font-bold">250+ problems on LeetCode</span>
          , qualified{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            TCS NQT (Java 88.9%)
          </span>
          , and I'm passionate about products that balance speed, scalability,
          and user experience. Currently open to{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            SDE / Software Engineer roles
          </span>
          .
        </p>
      </div>

      {/* Tech stack badges */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
        {techStack.map(({ icon, label }) => (
          <motion.div
            key={label}
            className="skill-pill text-gray-700 dark:text-gray-200 px-4 py-2"
            whileHover={{ scale: 1.08, y: -3 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-xl">{icon}</span>
            <span className="text-sm font-semibold">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Timeline cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-5xl mx-auto">
        {timeline.map(({ icon, title, desc }, i) => (
          <motion.div
            key={title}
            className="glass-card p-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.45 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="flex items-center gap-2 font-bold text-sm mb-2 text-gray-900 dark:text-white">
              <span className="text-xl">{icon}</span>
              <span className="gradient-text">{title}</span>
            </h3>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {desc}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default About;
