import React from "react";
import DetailesSection from "./DetailesSection";
import ContactFormSection from "./ContactFormSection";

const ContactSection = () => {
  return (
    <div className="py-10 border-b border-b-border grid grid-cols-5 gap-20">
      <div className="col-span-2">
        <DetailesSection />
      </div>
      <div className="col-span-3">
        <ContactFormSection />
      </div>
    </div>
  );
};

export default ContactSection;
