"use client";
import { useSectionInView } from "@/lib/hooks";
import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { categorizedSkills } from "@/lib/data";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.04, duration: 0.3 },
  }),
};

const Skills = () => {
  const { ref } = useSectionInView("Skills", 0.3);

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[85rem] scroll-mt-28 px-4 sm:px-0"
    >
      <SectionHeading>My Skills</SectionHeading>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {Object.entries(categorizedSkills).map(([category, { icon, skills }]) => (
          <motion.div
            key={category}
            className="glass-card p-6"
            variants={cardVariants}
          >
            {/* Category header */}
            <h4 className="text-base font-bold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100">
              <span className="text-2xl">{icon}</span>
              <span className="gradient-text">{category}</span>
            </h4>

            {/* Skill pills */}
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <motion.li
                  key={skill.name}
                  className="skill-pill text-gray-700 dark:text-gray-200"
                  variants={pillVariants}
                  custom={index}
                >
                  <span className="text-base">{skill.icon}</span>
                  <span className="font-medium text-xs">{skill.name}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
