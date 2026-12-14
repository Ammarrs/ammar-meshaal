import React from "react";

const ContactInput = ({label, placeholder}) => {
  return (
    <div className="input flex flex-col gap-3">
      <label htmlFor="name">
        {label}<sup> *</sup>
      </label>
      <input
        className="focus:border-accent outline-0 bg-button border border-stroke py-3 px-5 rounded-md"
        placeholder={placeholder}
        type="text"
        id="name"
      />
    </div>
  );
};

export default ContactInput;
