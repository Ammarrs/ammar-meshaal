import React from "react";

const JobStatus = () => {
  return (
    <div className="status flex gap-2 items-center">
      <div className="bg-accent w-1.5 h-1.5 rounded-4xl"></div>
      <span className="text-accent text-sm font-mono">
        Available for freelance
      </span>
    </div>
  );
};

export default JobStatus;
