import React from "react";
import { MdOutlineDone } from "react-icons/md";

const PricingPoint = ({ children }) => {
  return (
    <div className="flex gap-3 items-center text-sm">
      <MdOutlineDone />
      <span>{children}</span>
    </div>
  );
};

export default PricingPoint;
