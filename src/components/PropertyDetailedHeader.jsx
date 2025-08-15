import React from "react";
import { format } from "date-fns";

const PropertyDetailedHeader = ({ property }) => {
  if (!property) return null;

  const { title, price, ratePerSqft, emi, location, postedOn, status } =
    property;
  const formattedDate =
    postedOn && !isNaN(new Date(postedOn))
      ? format(new Date(postedOn), "MMM d, yyyy")
      : "Unknown Date";
  return (
    <div className="w-full px-4 md:px-10 py-4 bg-white shadow-sm">
      {/* Top Bar */}
      {/* <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-sm gap-2">
        <Breadcrumbs />
        <div className="text-xs text-gray-500 mt-1 md:mt-0">
          Posted on {format(new Date(postedOn), "MMM d, yyyy")} •{" "}
          <span className="text-green-600">{status}</span>
        </div>
      </div> */}

      {/* Main Info */}
      <div className="mt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              ₹{(price / 100000).toFixed(2)} Lac{" "}
              <span className="text-sm font-normal text-gray-600">
                @ ₹{ratePerSqft?.toLocaleString()} per sq.ft.
              </span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Estimated EMI ₹{emi?.toLocaleString()}
            </p>
          </div>

          <div className="border my-1  h-20" />
          <div className=" flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">{title}</p>
            <p className="text-sm text-gray-600 mt-1">{location}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full md:w-auto">
          <button className="bg-[#006ac2] text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-[#0054a0] transition">
            Contact Owner
          </button>
          <button className="border border-[#006ac2] text-[#006ac2] px-6 py-2 rounded-md text-sm font-semibold hover:bg-blue-50 transition">
            Wishlist
          </button>
          <div className="text-xs text-gray-500 mt-1 md:mt-0">
            Posted on {formattedDate} •{" "}
            <span className="text-green-600">{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailedHeader;
