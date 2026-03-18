import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

const SectionHeading = ({ children }: SectionHeadingProps) => {
  return (
    <div className="section-heading-wrapper">
      <h2 className="text-3xl font-bold capitalize text-center tracking-tight dark:text-white">
        {children}
      </h2>
      <div className="section-heading-accent" />
    </div>
  );
};

export default SectionHeading;
