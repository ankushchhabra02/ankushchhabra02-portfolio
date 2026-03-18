import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mb-10 px-4 text-center text-gray-500 dark:text-gray-500">
      <div className="mx-auto max-w-[45rem] border-t border-black/5 dark:border-white/5 pt-8">
        <small className="mb-2 block text-xs">
          &copy; {currentYear}{" "}
          <span className="gradient-text font-semibold">Ankush Chhabra</span>. All
          rights reserved.
        </small>
        <p className="text-xs leading-relaxed">
          <span className="font-medium text-gray-400 dark:text-gray-500">
            Built with{" "}
          </span>
          React &amp; Next.js · TypeScript · Tailwind CSS · Framer Motion ·
          Resend · Vercel
        </p>
      </div>
    </footer>
  );
};

export default Footer;
