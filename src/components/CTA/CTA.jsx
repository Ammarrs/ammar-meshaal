import React from "react";
import { SectionTitle } from "./../Title/SectionTitle";
import SectionHeading from "../Title/SectionHeading";
import Button from "../Buttons/Button";
import { GoArrowUpRight } from "react-icons/go";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <div className="py-10 flex flex-col gap-10">
      <SectionTitle>HAVE SOMETHING IN MIND?</SectionTitle>
      <div className="flex gap-30 justify-between">
        <SectionHeading>Let’s make it worth clicking.</SectionHeading>
        <div className="flex flex-col gap-10">
          <span className="text-secondary">
            Your next big idea deserves more than ordinary.
          </span>
          <Link to="/contact">
            <Button accent>
              <span>Start a conversation</span>
              <GoArrowUpRight />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTA;
