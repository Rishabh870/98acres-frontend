import { useMemo } from "react";

const lightColors = [
  "bg-red-100",
  "bg-yellow-100",
  "bg-green-100",
  "bg-blue-100",
  "bg-indigo-100",
  "bg-pink-100",
  "bg-purple-100",
  "bg-emerald-100",
];

const PropertyCategoryCard = ({ title, count, image }) => {
  const randomBg = useMemo(() => {
    const index = Math.floor(Math.random() * lightColors.length);
    return lightColors[index];
  }, []);

  return (
    <div
      className={`w-full h-80 rounded-xl overflow-hidden relative shadow-md group cursor-pointer ${randomBg}`}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-50 transition duration-300"></div>

      {/* Text */}
      <div className="absolute top-4 left-4 right-4 text-white z-10">
        <h3 className="text-2xl font-bold leading-tight">{title}</h3>
        <p className="text-sm text-gray-200 mt-1">{count} Properties</p>
      </div>
    </div>
  );
};
export default PropertyCategoryCard;
