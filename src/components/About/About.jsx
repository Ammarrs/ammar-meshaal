import React from "react";
import SectionHeading from "../Title/SectionHeading";
import { SectionTitle } from "../Title/SectionTitle";
import { div } from "three/src/nodes/math/OperatorNode.js";

const About = () => {
  return (
    <div className="py-10 flex flex-col gap-10 border-b border-b-border">
      <SectionTitle>02 / A LITTLE CONTEXT</SectionTitle>
      <div className="flex justify-between">
          <SectionHeading>
            A developer’s mind.
            <br /> A designer’s eye.
          </SectionHeading>
        
        <div className="flex flex-col gap-10 w-150">
          <span>
            I’m Ammar — an independent software developer who cares as much
            about how a product feels as how it works.
          </span>
          <span>
            bring design thinking to frontend development, shaping responsive
            interfaces with a strong visual point of view and clean, considered
            interactions.
          </span>
        </div>
      </div>
      <div className="flex justify-between text-sm text-secondary">
        <span>01 Intentional interfaces</span>
        <span>02 Clean, maintainable React</span>
        <span>03 Details that make a difference</span>
      </div>
    </div>
  );
};

export default About;
