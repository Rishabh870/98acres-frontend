import React, { useEffect } from "react";
import PropertyDetailedHeader from "../../components/PropertyDetailedHeader";
import Navbar from "../../components/Navbar";
import OverviewSection from "./components/Overview";
import { usePropertyStore } from "../../stores/usePropertyStore";
import OwnerDetailsSection from "./components/OwnerDetailsSection";

const PropertyDetails = () => {
  const fetchPropertyData = usePropertyStore(
    (state) => state.fetchPropertyData
  );
  const header = usePropertyStore((state) => state.header);

  useEffect(() => {
    fetchPropertyData();
  }, []);

  const tabs = ["Overview", "Dealer Details", "Reviews", "Recommendations"];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
      {/* Nav Tab */}
      <div className="w-full bg-white shadow-sm sticky top-0 z-40 border-b">
        <PropertyDetailedHeader property={header} />
        <div className="flex overflow-x-auto no-scrollbar whitespace-nowrap px-4 md:px-10 py-2 gap-4 text-sm font-medium text-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => scrollTo(tab.replace(/\s+/g, "-"))}
              className="hover:text-[#006ac2] transition whitespace-nowrap"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Sections below with corresponding IDs */}
      {/* Overview */}
      <div id="Overview" className=" px-4 h-fit md:px-10">
        <OverviewSection />
      </div>
      <div id="Dealer-Details" className=" px-4 md:px-10 h-fit ">
        <OwnerDetailsSection />
      </div>
      <div id="Reviews" className="py-10 px-4 md:px-10 h-fit ">
        Reviews
      </div>
      <div id="Recommendations" className="py-10 px-4 md:px-10 h-fit ">
        Recommendations
      </div>
    </div>
  );
};

export default PropertyDetails;
