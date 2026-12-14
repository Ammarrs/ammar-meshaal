import React from "react";
import { SectionTitle } from "../Title/SectionTitle";
import SectionHeading from "../Title/SectionHeading";
import { GoArrowUpRight } from "react-icons/go";
import EmailLink from "../Email/EmailLink";

const DetailesSection = () => {
  return (
    <div className="flex flex-col gap-10">
      <SectionTitle>LET’S TALK ABOUT YOUR IDEA</SectionTitle>
      <SectionHeading>A few details. A great beginning.</SectionHeading>
      <span className="text-secondary">
        Tell me what you’re building and where you want to take it. I’ll help
        shape the frontend from there.
      </span>
      <div className="pe-25">
        <hr className="border border-border" />
      </div>
      <SectionTitle>FIND ME ELSEWHERE</SectionTitle>
      <a
        href="https://github.com/Ammarrs"
        target="_blank"
        className="flex gap-3 items-center font-heading text-3xl underline"
      >
        Github <GoArrowUpRight />
      </a>
      <a
        href="https://linkedin.com/in/ammar-meshaal"
        target="_blank"
        className="flex gap-3 items-center font-heading text-3xl underline"
      >
        Linkedin <GoArrowUpRight />
      </a>
      <div className="flex flex-col gap-3">
        <SectionTitle>PREFER EMAIL?</SectionTitle>
        <EmailLink>ammarsmeshaal@gmail.com</EmailLink>
      </div>
    </div>
  );
};

export default DetailesSection;
