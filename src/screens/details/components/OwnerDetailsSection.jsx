import React, { useState } from "react";
import { usePropertyStore } from "../../../stores/usePropertyStore"; // or pass via props

const OwnerDetailsSection = () => {
  const [copied, setCopied] = useState(false);
  const owner = usePropertyStore((state) => state.owner);

  if (!owner || Object.keys(owner).length === 0) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`+91-${owner.phone}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full px-4 md:px-10 py-8 bg-white rounded-lg shadow-sm flex flex-col md:flex-row gap-8">
      {/* 🔹 Owner Info */}
      <div className="md:w-1/2 h-full space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">Owner Details</h3>
        <div className="flex h-full gap-4">
          <img
            src={
              owner.image ||
              "https://static.vecteezy.com/system/resources/previews/013/360/247/non_2x/default-avatar-photo-icon-social-media-profile-sign-symbol-vector.jpg"
            }
            alt="Owner"
            className="w-36 h-52 rounded-md object-cover"
          />
          <div className="h-full w-full flex flex-col justify-between space-y-2">
            {/* Top: Name & Phone */}
            <div>
              <h4 className="text-lg font-bold text-gray-800">{owner.name}</h4>
              <p className="text-sm font-normal text-gray-400">{owner.email}</p>
              <button
                className="text-sm text-blue-600 underline mt-1"
                onClick={handleCopy}
              >
                +91-{owner.phone}
              </button>
              {copied && (
                <span className="ml-2 text-green-600 text-xs">Copied!</span>
              )}
            </div>

            {/* Bottom: Listed + Localities */}
            <div className="mt-auto text-sm text-gray-700 space-y-2 pt-2 border-t border-gray-200">
              <p className="font-semibold">
                Properties Listed: <strong>{owner.totalListed}</strong>
              </p>
              <p className="font-semibold">
                Localities:{" "}
                <span className="text-gray-600 font-normal">
                  {owner.localities.join(", ")}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔸 Enquiry Form */}
      <div className="md:w-1/2 space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">
          Send Enquiry to Owner
        </h3>

        <div className="space-y-3">
          <div className="flex items-center gap-4 w-full">
            <select className="w-full border rounded-md p-2 text-sm outline-none">
              <option disabled value="">
                You are
              </option>
              <option value="individual">Individual</option>
              <option value="dealer">Dealer</option>
            </select>

            <select className="w-full border rounded-md p-2 text-sm outline-none">
              <option disabled value="">
                Reason to buy
              </option>
              <option value="investment">Investment</option>
              <option value="self-use">Self Use</option>
            </select>
          </div>
          <div className="flex items-center gap-4 w-full">
            <input
              type="text"
              placeholder="Name"
              className="w-full border rounded-md p-2 text-sm outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-md p-2 text-sm outline-none"
            />
          </div>

          <textarea
            maxLength={400}
            placeholder="I am interested in this Property."
            className="w-full border rounded-md p-2 text-sm outline-none h-24"
          />

          <div className="flex items-start gap-2 text-sm text-gray-700">
            <input type="checkbox" className="mt-1" />
            <span>
              I agree to the{" "}
              <a href="#" className="text-blue-600 underline">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-600 underline">
                Privacy Policy
              </a>
            </span>
          </div>

          <button className="bg-[#006ac2] text-white w-full py-2 rounded-md font-semibold hover:bg-[#0054a0] transition">
            Send Enquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default OwnerDetailsSection;
