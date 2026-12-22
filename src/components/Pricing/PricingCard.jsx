import React from "react";
import PricingPoint from "./PricingPoint";
import Button from "../Buttons/Button.jsx";
import { GoArrowUpRight } from "react-icons/go";

const PricingCard = ({ recommended = false, price }) => {
  // console.log(price);
  const { tier, value, slogan, describtion, benifits, note } = price;

  return (
    <div
      className={`relative px-10 py-20  border ${recommended ? "bg-accent/10 border-accent" : "bg-button border-border"} rounded-lg flex flex-col gap-10 justify-between`}
    >
      {recommended && (
        <div className="absolute bg-accent text-background text-sm font-mono py-2 px-5 w-full top-0 left-0 rounded-t-lg">
          <span>Recommended - client's best option</span>
        </div>
      )}
      <div className="flex flex-col gap-7">
        <span
          className={`card-title ${recommended ? "text-accent" : ""} text-4xl`}
        >
          {tier}
        </span>
        <div className="flex flex-col gap-2">
          <span className="price text-4xl">{value}</span>
          <span className="text-secondary text-xs">USD per project</span>
        </div>
        <span className="text-secondary text-sm">{slogan}</span>
        <span>{describtion}</span>
        <hr className="border-stroke" />
        <div className="flex flex-col gap-3">
          {benifits.map(({id, name}) => (<PricingPoint key={id}>{name}</PricingPoint>))}
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <span>Not a complete page or website.</span>
        <div>
          <Button accent={recommended}>
            Select This Option <GoArrowUpRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
