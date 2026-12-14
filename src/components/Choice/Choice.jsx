import React, { useState } from "react";

const Choice = ({ children, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`py-3 px-5 select-none cursor-pointer transition-colors duration-200 border border-stroke text-secondary rounded-md drop-shadow-[0_0_7px_rgba(209,255,92,0.4)] ${isActive ? "bg-accent" : "hover:border-accent hover:bg-accent/10 hover:text-accent"}`}
    >
      <span className={isActive ? "text-background" : ""}>{children}</span>
    </div>
  );
};

export default Choice;
