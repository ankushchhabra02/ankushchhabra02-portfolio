"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

const Contact = () => {
  const { ref } = useSectionInView("Contact");

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="scroll-mt-28 mb-20 sm:mb-28 w-[min(100%,38rem)] text-center"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <SectionHeading>Contact me</SectionHeading>

      <p className="text-gray-600 dark:text-gray-400 -mt-4 mb-8 text-sm">
        Reach me at{" "}
        <a
          className="gradient-text font-semibold hover:underline"
          href="mailto:ankushchhabra2002@gmail.com"
        >
          ankushchhabra2002@gmail.com
        </a>{" "}
        or send a message below.
      </p>

      <form
        className="glass-card p-6 flex flex-col gap-3 text-left"
        action={async (formData) => {
          const { error } = await sendEmail(formData);
          if (error) {
            toast.error(error);
            return;
          }
          toast.success("Email sent successfully!");
        }}
      >
        <input
          className="h-12 px-4 rounded-lg bg-white/70 dark:bg-white/10 border border-black/10 dark:border-white/10 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300/30 dark:focus:border-indigo-400 transition-all text-sm"
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email address"
        />
        <textarea
          className="h-44 p-4 rounded-lg bg-white/70 dark:bg-white/10 border border-black/10 dark:border-white/10 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300/30 dark:focus:border-indigo-400 transition-all text-sm resize-none"
          name="message"
          placeholder="Your message..."
          required
          maxLength={5000}
        />
        <SubmitBtn />
      </form>
    </motion.section>
  );
};

export default Contact;
