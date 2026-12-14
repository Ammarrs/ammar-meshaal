import React from "react";

const ContactTextarea = () => {
  return (
    <div className="flex flex-col gap-5">
      <span>Tell me about your project *</span>
      <textarea
        name=""
        id=""
        rows="7"
        className="resize-none bg-button border border-stroke py-3 px-5 rounded-md focus:border-accent outline-0"
        placeholder="Your idea, goals, key pages and any references…"
      ></textarea>
    </div>
  );
};

export default ContactTextarea;
