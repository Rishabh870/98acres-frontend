import { useState } from "react";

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

export default function MobileSidebar({ isOpen, onClose }) {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    isOpen && (
      <div className="fixed inset-0 z-40">
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />

        {/* Sidebar */}
        <div className="fixed top-0 right-0 h-screen max-md:w-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out translate-x-0">
          {/* Header */}
          <div className="relative bg-[#006ac2] text-white h-32 md:h-16 flex items-center px-4">
            <div className="flex flex-col md:hidden">
              <h5 className="text-xl font-bold">Welcome</h5>
              <span className="text-[13px]">Guest Profile</span>
              <button className="w-full bg-white text-[#006ac2] mt-2 hover:bg-gray-100 font-medium rounded-md text-sm px-4 py-1.5">
                Login/Register
              </button>
            </div>
            <button
              onClick={onClose}
              className="text-lg absolute top-4 right-4 hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {/* Menu Items */}
          <div className="p-4 space-y-2 overflow-y-auto h-[calc(100%-8rem)]">
            {Object.keys(dropdownContent).map((item) => (
              <div key={item} className="border-b pb-2">
                <div
                  className="flex justify-between items-center text-gray-800 font-medium py-2 cursor-pointer hover:text-[#006ac2]"
                  onClick={() => toggleDropdown(item)}
                >
                  {item}
                  <span className="text-xl">
                    {openDropdown === item ? "−" : "+"}
                  </span>
                </div>

                {/* Dropdown Links */}
                {openDropdown === item && (
                  <div className="ml-3 mt-2 space-y-3">
                    {Object.entries(dropdownContent[item]).map(
                      ([section, links]) => (
                        <div key={section}>
                          <h4 className="text-sm font-semibold text-[#006ac2] mb-1">
                            {section}
                          </h4>
                          <ul className="space-y-1 text-gray-700 text-sm">
                            {links.map((link, i) => (
                              <li
                                key={i}
                                className="hover:text-[#006ac2] cursor-pointer"
                              >
                                {link}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
}
