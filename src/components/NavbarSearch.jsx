import React from "react";
import { FaSearch } from "react-icons/fa";

const NavbarSearch = () => {
  return (
    <div className="flex w-full flex-col max-md:w-full pl-5 items-center ">
      <div className="flex items-center w-full mx-auto rounded-xl ">
        <select
          className="bg-gray-50 border hidden md:block outline-none border-gray-300 text-gray-900 text-sm rounded-s-md p-2.5"
          defaultValue="buy"
        >
          <div className=" bg-white rounded-md mt-4">
            <option className="outline-none bg-transparent" value="buy">
              Buy
            </option>
            <option className="outline-none bg-transparent" value="rent">
              Rent
            </option>
            <option className="outline-none bg-transparent" value="project">
              Project
            </option>
            <option className="outline-none bg-transparent" value="property">
              Property
            </option>
            <option className="outline-none bg-transparent" value="land">
              Land/Plots
            </option>
          </div>
        </select>

        <input
          placeholder="Search..."
          className="bg-gray-50 border w-full  lg:w-80 xl:w-96 border-gray-300  text-gray-900 text-sm max-md:rounded-s-md outline-none block  p-2.5"
        />
        <button className="w-12 h-full lg:w-32 border flex justify-center items-center   text-white border-t-white border-r-white border-b-white border-l-0 bg-white hover:bg-gray-100  outline-none focus:outline-none font-medium rounded-e-md text-sm  sm:w-auto px-4 py-2.5 text-center">
          <span className="hidden text-center md:inline-block hover:text-[#006bc2e2] text-[#006ac2]">
            Search
          </span>
          <FaSearch
            size={14}
            className=" md:hidden text-[#006ac2] my-[0.170rem] flex justify-center items-center "
          />
        </button>
      </div>
    </div>
  );
};

export default NavbarSearch;
