import { useState } from "react";
import Choice from "./../Choice/Choice";

const Pricing = () => {
  const [selectedPrice, setSelectedPrice] = useState(null);

  return (
    <div className="flex gap-10">
      <Choice
        isActive={selectedPrice === "$150-$300"}
        onClick={() =>
          setSelectedPrice((prev) =>
            prev === "$150-$300" ? null : "$150-$300",
          )
        }
      >
        $150-$300
      </Choice>

      <Choice
        isActive={selectedPrice === "$400-$800"}
        onClick={() =>
          setSelectedPrice((prev) =>
            prev === "$400-$800" ? null : "$400-$800",
          )
        }
      >
        $400-$800
      </Choice>

      <Choice
        isActive={selectedPrice === "Let's discuss"}
        onClick={() =>
          setSelectedPrice((prev) =>
            prev === "Let's discuss" ? null : "Let's discuss",
          )
        }
      >
        Let's discuss
      </Choice>
    </div>
  );
};

export default Pricing;
