import React from "react";
import { SectionTitle } from "../Title/SectionTitle";
import SectionHeading from "../Title/SectionHeading";

const PricingLead = () => {
  return (
    <div className="py-10 flex flex-col gap-10">
      <SectionTitle>SIMPLE SCOPE. CLEAR INVESTMENT.</SectionTitle>
      <div className="flex gap-10 justify-between">
        <SectionHeading>Big on craft. Clear on cost.</SectionHeading>
        <div className="flex flex-col gap-5 justify-center">
          <span className="text-secondary text-xl">
            Frontend services for ideas that deserve a thoughtful, well-built
            home on the web.
          </span>
          <span className="text-accent text-sm">USD · PROJECT-BASED · FRONTEND · BACKEND IS NEGOTIATIABLE CONTACT ME</span>
        </div>
      </div>
    </div>
  );
};

export default PricingLead;
