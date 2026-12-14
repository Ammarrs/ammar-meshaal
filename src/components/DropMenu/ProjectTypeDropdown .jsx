
import React, { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const ProjectTypeDropdown = () => {
  const [selected, setSelected] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  const options = [
    "Landing page",
    "Multi-page website",
    "Frontend / existing API",
    "Something else",
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <label className="text-sm text-secondary">
        Project type <span className="text-white">*</span>
      </label>

      <div ref={dropdownRef} className="relative w-full">

        {/* Dropdown Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full h-11 px-3 flex items-center justify-between
          bg-[#141516] border border-[#1c1d1e] rounded-md
          text-sm text-left text-white
          hover:border-accent transition-colors duration-200"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className={selected ? "text-white" : "text-secondary"}>
            {selected || "Select a project type"}
          </span>

          {isOpen ? (
            <FiChevronUp size={16} />
          ) : (
            <FiChevronDown size={16} />
          )}
        </button>

        {/* Dropdown Options */}
        {isOpen && (
          <div
            className="absolute top-full left-0 mt-2 w-full z-50
            bg-[#141516] border border-[#1c1d1e] rounded-md
            shadow-lg overflow-hidden py-1"
            role="listbox"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleSelect(option)}
                className={`w-full px-3 py-3 text-left text-sm
                transition-colors duration-150
                hover:bg-accent hover:text-background
                ${
                  selected === option
                    ? "text-accent"
                    : "text-[#d0d0d0]"
                }`}
                role="option"
                aria-selected={selected === option}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        <input
          type="hidden"
          name="projectType"
          value={selected}
        />

      </div>
    </div>
  );
};

export default ProjectTypeDropdown;
