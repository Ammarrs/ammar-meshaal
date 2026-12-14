import React from "react";
import { SectionTitle } from "./../Title/SectionTitle";
import SectionHeading from "./../Title/SectionHeading";
import JobStatus from "../Status/JobStatus";

const ContactQoute = () => {
  return (
    <div className="py-10 flex flex-col gap-10 border-b border-b-border">
      <SectionTitle>CONTACT / OPEN FOR COLLABORATION</SectionTitle>
      <div className="flex justify-between">
        <SectionHeading>
          Good things
          <br /> start with hello.
        </SectionHeading>
        <div className="flex flex-col gap-10">
          <span className="text-secondary">
            Have an idea, a challenge, or a good “what if”? I’d love to hear it.
          </span>
          <JobStatus/>
        </div>
      </div>
    </div>
  );
};

export default ContactQoute;
