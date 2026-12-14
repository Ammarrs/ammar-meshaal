import React from "react";
import cv from "/cv/Ammar_Elsaeid_Frontend_Main.pdf";

const Button = ({ accent, cv, children }) => {
  const className = `py-3 px-4 border border-border rounded-lg tracking-wide transition-all duration-200 ease-out active:scale-[0.97] ${accent ? "bg-accent text-background hover:bg-accent/85" : "bg-button hover:bg-button/75"}`;
  // <button className={className}>
  //   {!cv && <span className="flex gap-2 items-center">{children}</span>}
  //   {cv && (
  //     <a
  //       href={cv}
  //       download={"Ammar-Meshaal-CV.pdf"}
  //       className="flex gap-2 items-center"
  //     >
  //       {children}
  //     </a>
  //   )}
  // </button>
  if (cv) {
    return (
      <a
        href="/cv/Ammar_Elsaeid_Frontend_Main.pdf"
        download="Ammar-Meshaal-CV.pdf"
        className={`${className} inline-flex gap-2 items-center`}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={className}>
      <span className="flex gap-2 items-center">{children}</span>
    </button>
  );
};

export default Button;
