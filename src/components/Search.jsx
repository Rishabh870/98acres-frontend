import React from "react";
import { FaSearch } from "react-icons/fa";
import CategoryTabs from "./CategoryTab";
import { MdMyLocation } from "react-icons/md";
const Search = () => {
  return (
    <div className="flex flex-col w-full max-md:px-6 items-center px-3 py-2 bg-white rounded-xl shadow-lg">
      <div className="w-full bg-white  rounded-t-md">
        <div className="flex items-center w-full ">
          <CategoryTabs
            onSelect={(selectedType) => {
              console.log("Selected:", selectedType);
            }}
          />
        </div>
      </div>
      <div className="flex items-center w-full  rounded-b-xl ">
        <select
          className="bg-white  hidden md:block outline-none font-semibold  text-gray-900 text-sm rounded-bl-md p-2.5 py-[10.5px]"
          defaultValue=""
        >
          <div className=" bg-white rounded-md mt-4">
            <option className="outline-none bg-transparent" value="">
              All Residence
            </option>
            <option className="outline-none bg-transparent " value="">
              All Commercial
            </option>
          </div>
        </select>

        <input
          placeholder="Search..."
          className="bg-white w-full md:w-full py-6 text-gray-900 text-sm max-md:rounded-s-md outline-none block  p-2.5"
        />
        <button className=" bg-[#b5ddff] rounded-full p-2 mr-4">
          <MdMyLocation className="text-[#006ac2] text-xl" />
        </button>
        <button className="w-12 bg-[#006ac2] lg:w-32 border h-full text-white border-t-white border-r-white border-b-white border-l-0  hover:bg-gray-100  outline-none focus:outline-none font-medium rounded-md text-sm  sm:w-auto px-4 py-2.5 text-center">
          <span className="hidden lg:inline-block  text-white">Search</span>
          <FaSearch
            size={14}
            className=" lg:hidden flex justify-center items-center "
          />
        </button>
      </div>
    </div>
  );
};

export default Search;
