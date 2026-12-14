import Button from "./../Buttons/Button";
import { GoArrowUpRight } from "react-icons/go";
import { GoArrowDown } from "react-icons/go";

import Illustration from "./Illustration";
import JobStatus from "../Status/JobStatus";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex">
        <div className="content flex flex-col gap-5 justify-baseline">
          <span className="text-secondary text-xs">
            INDEPENDENT DEVELOPER / CREATIVE MIND
          </span>
          <JobStatus />
          <div className="name flex flex-col font-bold text-9xl font-heading">
            <span className="px-0.5">AMMAR</span>
            <span>MESHAAL</span>
          </div>
          <div className="title font-heading text-xl">
            <span>Freelancer & Software Developer</span>
          </div>
          <div className="text-secondary w-90">
            <span>
              I turn ambitious ideas into distinctive digital experiences.
              Thoughtful interfaces. Serious craft.
            </span>
          </div>
          <div className="flex gap-3">
            <Link to="/work">
              <Button accent>
                Explore My Work <GoArrowUpRight />
              </Button>
            </Link>
            <Link to="/contact">
              <Button>
                let's build somthing
                <GoArrowUpRight />
              </Button>
            </Link>
          </div>
        </div>
        <Illustration />
      </div>
      <div className="flex justify-between items-center font-mono text-xs text-secondary">
        <span>DESIGN-LED. ENGINEERED TO WORK.</span>
        <span>01 / CONCEPT CHARACTER</span>
      </div>
      <div className="flex justify-between items-center text-xs border-t border-t-border py-7">
        <span>FRONTEND DEVELOPMENT</span>
        <span className="text-secondary">
          REACT / TYPESCRIPT / TAILWIND CSS
        </span>
        <span className="flex items-center gap-2 text-secondary">
          SCROLL TO EXPLORE <GoArrowDown />
        </span>
      </div>
    </div>
  );
};

export default Hero;
