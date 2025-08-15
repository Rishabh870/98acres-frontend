import { useState, useRef, useEffect } from "react";

const menuItems = ["Buyer", "Tenant", "Owner", "Dealer/Builder", "Insights"];
const dropdownContent = {
  Buyer: {
    "BUY A HOME": ["Flats"],
  },

  Tenant: {
    "RENT A HOME": ["1 BHK / 2 BHK Apartments"],
  },

  Owner: {
    "POST YOUR PROPERTY": [
      "List Property for Sale",
      "List Property for Rent",
      "List Property for Residential",
      "List Property for Commercial",
    ],
  },

  "Dealer/Builder": {
    "BUILDER SERVICES": ["New Project Marketing"],
  },

  Insights: {
    "KNOW YOUR AREA": ["Locality Insights"],
  },
};

export default function NavMenu() {
  const [activeItem, setActiveItem] = useState(null);
  const containerRef = useRef(null);

  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const [activeSubCategory, setActiveSubCategory] = useState(null);
  const tabRefs = useRef({});

  useEffect(() => {
    if (!activeItem || !tabRefs.current[activeItem]) return;
    const el = tabRefs.current[activeItem];
    setUnderlineStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
    });
    if (dropdownContent[activeItem]) {
      setActiveSubCategory(Object.keys(dropdownContent[activeItem])[0]);
    }
  }, [activeItem]);

  return (
    <div
      ref={containerRef}
      className="relative hidden xl:flex items-center space-x-6 font-medium text-[#B8B3AE]"
    >
      {menuItems.map((item) => (
        <div
          key={item}
          className="relative h-full flex items-center cursor-pointer"
          onMouseEnter={() => setActiveItem(item)}
          onMouseLeave={() => {
            setActiveItem(null);
            setActiveSubCategory(null);
          }}
        >
          <a
            href="#"
            ref={(el) => (tabRefs.current[item] = el)}
            className={`px-1 transition-colors ${
              activeItem === item ? "text-white" : "text-[#B8B3AE]"
            }`}
          >
            For {item}
          </a>

          {/* Dropdown */}
          {activeItem === item && dropdownContent[item] && (
            <div className="absolute top-[2rem] left-1/2 -translate-x-1/2 mt-2 bg-white rounded-md shadow-lg z-50 p-4 w-[15rem] max-w-[1000px]">
              <div className="flex flex-wrap gap-6">
                {Object.entries(dropdownContent[item]).map(
                  ([sectionTitle, options], idx) => (
                    <div key={idx} className="min-w-[180px]">
                      <h4 className="font-semibold mb-2 text-[#006ac2] text-sm">
                        {sectionTitle}
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {options.map((opt, i) => (
                          <li
                            key={i}
                            className="hover:text-[#006ac2] cursor-pointer"
                          >
                            {opt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      ))}
      {/* Animated Underline */}
    </div>
  );
}
