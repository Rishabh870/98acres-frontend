import Carousel from "react-multi-carousel";
import { usePropertyStore } from "../../../stores/usePropertyStore"; // or pass via props
import {
  FaRulerCombined,
  FaHome,
  FaRupeeSign,
  FaMapMarkerAlt,
  FaBuilding,
  FaClock,
} from "react-icons/fa";

const OverviewSection = () => {
  const {
    images = [],
    area = "",
    carpetArea = 0,
    builtUpArea = 0,
    configuration = "",
    price = 0,
    rate = 0,
    address = "",
    floor = "",
    age = "",
  } = usePropertyStore((state) => state.overview || {});
  const responsive = {
    all: {
      breakpoint: { max: 4000, min: 0 },
      items: 1,
    },
  };
  return (
    <div
      id="Overview"
      className="py-10 px-4 md:px-10 flex flex-col lg:flex-row gap-8"
    >
      {/* Left: Image Carousel */}
      <div className="w-full lg:w-2/3 h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow">
        <Carousel
          responsive={responsive}
          infinite
          autoPlay
          showDots
          arrows={false}
          autoPlaySpeed={3000}
          className="h-full"
          itemClass="h-full"
          containerClass="carousel-container h-full"
        >
          {images?.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Image ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          ))}
        </Carousel>
      </div>

      {/* Right: Property Details */}
      <div className="w-full mx-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Area Section */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaRulerCombined /> Area
            </h4>
            <p className="text-sm text-gray-600 mt-1">
              Built Up area: {builtUpArea} sq.ft. (
              {(builtUpArea * 0.092903).toFixed(2)} sq.m.)
            </p>
            <p className="text-sm text-gray-600">
              Carpet area: {carpetArea} sq.ft. (
              {(carpetArea * 0.092903).toFixed(2)} sq.m.)
            </p>
          </div>

          {/* Configuration */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaHome /> Configuration
            </h4>
            <p className="text-sm text-gray-600 mt-1">{configuration}</p>
          </div>

          {/* Price */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaRupeeSign /> Price
            </h4>
            <p className="text-sm text-gray-600 mt-1">
              ₹ {price.toLocaleString()} <br /> @ ₹{rate.toLocaleString()} per
              sq.ft.
            </p>
          </div>

          {/* Address */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaMapMarkerAlt /> Address
            </h4>
            <p className="text-sm text-gray-600 mt-1">{address}</p>
          </div>

          {/* Floor Number */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaBuilding /> Floor Number
            </h4>
            <p className="text-sm text-gray-600 mt-1">{floor}</p>
          </div>

          {/* Property Age */}
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FaClock /> Property Age
            </h4>
            <p className="text-sm text-gray-600 mt-1">{age}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;
