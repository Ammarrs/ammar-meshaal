import React from "react";
import PricingLead from "../components/Pricing/PricingLead";
import PricingCard from "../components/Pricing/PricingCard";

const Pricing = () => {
  const prices = [
    {
      id: 1,
      tier: "Free Trial",
      price: "$0",
      slogan: "A small start, clear direction.",
      describtion: "Try the collaboration before committing to a full build.",
      benifits: [
        {id: 1,name:"Limited UI sample"},
        {id: 2,name:"A focused visual direction"},
        {id: 3,name:"A chance to test the fit"},
      ],
      note: "Not a complete page or website.",
      recommended: false,
    },
    {
      id: 2,
      tier: "Starter",
      price: "$150-$300",
      slogan: "Small site. Strong first impression.",
      describtion:
        "For landing pages and compact websites that do the essentials well.",
      benifits: [
        {id: 1,name:"1-3 pages"},
        {id: 2,name:"Responsive React development"},
        {id: 3,name:"Basic interactions"},
        {id: 4,name:"2 revision rounds"},
      ],
      note: "Scope confirmed before we start.",
      recommended: false,
    },
    {
      id: 3,
      tier: "Professional",
      price: "$400-$800",
      slogan: "The full frontend experience.",
      describtion:
        "For a more ambitious website, with motion and connected experiences.",
      benifits: [
        {id: 1,name:"5-7 pages"},
        {id: 2,name:"Responsive React development"},
        {id: 3,name:"Existing API integration"},
        {id: 4,name:"Deployment"},
        {id: 5,name:"3 revision rounds"},
      ],
      note: "Existing APIs only. No backend build.",
      recommended: true,
    },
  ];
  return (
    <div>
      <PricingLead />
      <div className="py-10 grid grid-cols-3 gap-10">
        {prices.map((price) => (
          <PricingCard key={price.id} recommended={price.recommended} price={price} />
        ))}
      </div>
    </div>
  );
};

export default Pricing;
