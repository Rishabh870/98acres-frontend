import React, { useRef, useState, useEffect } from "react";

const categories = [
  "Buy",
  "Rent",
  "New Launch",
  "Commercial",
  "Project",
  "Land/Plots",
];

const CategoryTabs = () => {
  const [selected, setSelected] = useState("Buy");
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const containerRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    const el = tabRefs.current[selected];
    if (el) {
      setUnderlineStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
      });
    }
  }, [selected]);

  const handleSelect = (item) => {
    setSelected(item);
  };

  return (
    <div className="relative w-full p-2.5   mx-auto border-b ">
      {/* Underline */}
      <div
        className="absolute bottom-0 h-[3px] bg-[#006ac2] transition-all duration-300"
        style={underlineStyle}
      />

      {/* Tabs */}
      <div
        ref={containerRef}
        className="flex items-center justify-between w-full gap-1"
      >
        {categories.map((item, index) => (
          <React.Fragment key={item}>
            <button
              ref={(el) => (tabRefs.current[item] = el)}
              onClick={() => handleSelect(item)}
              className={`flex-1 text-center py-2 transition-colors w-fit duration-200 text-xs lg:text-sm xl:text-lg font-medium ${
                selected === item
                  ? "text-[#006ac2]"
                  : "text-gray-600 hover:text-[#006ac2]"
              }`}
            >
              {item}
            </button>
          </React.Fragment>
        ))}

        <div className="w-px h-6 bg-gray-300 mx-1 self-center" />

        {/* Extra Button at end */}
        <button
          onClick={() => console.log("Extra button clicked")}
          className={`flex-1  text-center py-2 transition-colors min-w-fit duration-200 text-xs lg:text-sm xl:text-lg font-medium ${"text-gray-600 hover:text-[#006ac2]"}`}
        >
          Post Property
        </button>
      </div>
    </div>
  );
};

export default CategoryTabs;
