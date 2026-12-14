import React from "react";
import ContactInput from "../Input/ContactInput";
import ProjectTypeDropdown from "../DropMenu/ProjectTypeDropdown ";
import Pricing from "../Pricing/Pricing";
import ContactTextarea from "../Input/ContactTextarea";
import Button from "../Buttons/Button";
import { GoArrowUpRight } from "react-icons/go";

const ContactFormSection = () => {
  return (
    <div className="grid grid-cols-2 gap-10">
      <ContactInput label={"Your Name"} placeholder="How should i call you"/>
      <ContactInput label={"Email address"} placeholder="you@example.com"/>
      <div className="col-span-2">
        <ProjectTypeDropdown />
      </div>
      <div className="flex flex-col gap-7 col-span-2">
        <span>
          Budget <sup>*</sup>
        </span>
        <div className="flex gap-10">
          <Pricing />
        </div>
        <div>
          <ContactTextarea/>
        </div>
        <div>
          <Button accent>Send youe message <GoArrowUpRight/></Button>
        </div>
        <div className="flex flex-col gap-5 text-accent">
          <span>* indicates required fields</span>
          <span>Feel free to let me know what you have in mind.</span>
        </div>
      </div>
    </div>
  );
};

export default ContactFormSection;
