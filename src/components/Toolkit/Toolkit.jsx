import React, { useEffect, useState } from "react";
import { SectionTitle } from "../Title/SectionTitle";
import SectionHeading from "../Title/SectionHeading";
import Tag from "../Tag/Tag";

const Toolkit = () => {
  // const [tools, setTools] = useState([]);
  const toolsList = [
    { id: 1, name: "React" },
    { id: 2, name: "JavaScript" },
    { id: 3, name: "TypeScript" },
    { id: 4, name: "Tailwind CSS" },
    { id: 5, name: "Node.js" },
    { id: 6, name: "express.js" },
    { id: 7, name: "Git / Github" },
  ];

  // useEffect(() => {
  //   setTools(toolsList);
  // }, [toolsList]);

  return (
    <div className="py-10 flex flex-col gap-10 border-b border-b-border">
      <SectionTitle>03 / MY TOOLKIT</SectionTitle>
      <SectionHeading>The right tools. No limits.</SectionHeading>
      <div className="flex gap-3 flex-wrap">
        {toolsList.map((tool) => (
          <Tag key={tool.id}>{tool.name}</Tag>
        ))}
      </div>
    </div>
  );
};

export default Toolkit;
