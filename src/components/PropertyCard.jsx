import { useState } from "react";
import { IoHeartOutline } from "react-icons/io5";
import { IoIosHeart } from "react-icons/io";
import { useHomeStore } from "../stores/useHomestore";

const PropertyCard = ({
  id,
  image,
  liked,
  price,
  title,
  subtitle,
  postedBy,
  createdAt,
}) => {
  const { togglePropertyLike } = useHomeStore();

  const [like, setLiked] = useState(liked);
  const handleLikeToggle = () => {
    console.log("liked", like);
    togglePropertyLike(id);
    setLiked(!like);
  };
  return (
    <div className="w-full xl:w-56 max-w-xs mx-auto bg-white rounded-xl overflow-hidden shadow-lg my-5">
      <div className="relative w-full h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover rounded-xl w-full h-full"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 rounded-xl pointer-events-none">
          <div className="w-full h-full bg-gradient-to-b from-black/90 via-transparent to-black/0 rounded-xl"></div>
        </div>
        {/* Like Icon */}
        <button
          onClick={handleLikeToggle}
          className="absolute top-2 right-2 bg-transparent  p-1 rounded-full  focus:outline-none"
        >
          {liked ? (
            <IoHeartOutline size={23} className={"text-white"} />
          ) : (
            <IoIosHeart size={23} className={"text-red-500"} />
          )}
        </button>
        {/* Price Tag */}
        <div className="absolute bottom-2 left-2 bg-white bg-opacity-70 text-black text-sm px-2 py-1 rounded">
          ₹{price}
        </div>
      </div>

      <div className="p-3">
        {/* Title */}
        <h2 className="text-base font-semibold text-gray-900 truncate">
          {title}
        </h2>
        {/* Subtitle */}
        <p className="text-sm text-gray-600 truncate">{subtitle}</p>

        {/* Footer Info */}
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>By {postedBy}</span>
          <span>{createdAt}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
