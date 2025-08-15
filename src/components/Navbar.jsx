import { useState, useRef } from "react";
import { FaMapMarkerAlt, FaUserCircle } from "react-icons/fa";
import NavbarSearch from "./NavbarSearch";
import { RiMenu3Fill, RiMenu2Fill } from "react-icons/ri";
import NavMenu from "./NavMenu";
import MobileSidebar from "./SideNavBar";

export default function Navbar({ showStickySearch }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  return (
    <nav
      className={` top-0 left-0 w-full h-16 z-[99999999] backdrop-blur-md shadow-md px-4 py-3 ${
        showStickySearch ? "bg-[#006ac2] fixed " : "bg-transparent absolute "
      }`}
    >
      <div className="flex h-full items-center xl:justify-evenly justify-between max-w-[1400px] mx-auto">
        {/* Left: Logo + Location */}
        <div className="flex flex-row items-center w-fit xl:w-2/6 ">
          {/* Mobile Hamburger */}
          <RiMenu2Fill
            className={`text-3xl text-white  max-md:block hidden mr-3  cursor-pointer `}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
          <div
            className={`${
              !showStickySearch ? "flex  md:flex-row" : "hidden md:flex"
            }   max-lg:flex-col md:items-center md:space-x-4`}
          >
            <h1
              className={`text-base md:text-xl xl:text-3xl font-bold max-md:h-5 cursor-pointer ${
                showStickySearch ? "text-white" : "text-white"
              }`}
            >
              98Acres
            </h1>
            <button
              className="flex min-w-full items-center mx-0 p-0 max-md:text-[10px] text-xs md:text-sm text-white"
              aria-label="Detect Location"
            >
              <FaMapMarkerAlt className={`text-white mr-2`} />
              <span className="hidden lg:block mr-1">Detect </span>
              <span className="">Location</span>
            </button>
          </div>
        </div>
        {/* center and right */}
        <div className="flex flex-row items-center w-full h-full xl:w-4/6 justify-between space-x-4">
          {/* Center: Desktop Menu */}
          <div className=" w-full h-full">
            <div
              className={`h-full ${
                showStickySearch ? "hidden" : " hidden xl:flex"
              }`}
            >
              <NavMenu />
            </div>
            {showStickySearch && <NavbarSearch />}
          </div>

          {/* Right: Post Button, Profile, Mobile Menu */}
          <div
            className={`flex items-center max-md:mx-0 space-x-4 ${
              showStickySearch ? "max-md:hidden" : ""
            }`}
          >
            {/* Post Property */}
            <button
              className={`bg-white px-5 py-2 md:py-1 rounded-md min-w-32 w-fit text-sm items-center justify-center ${
                showStickySearch ? "hidden md:flex" : "block"
              } `}
            >
              {/* Show on md and up */}
              <span className="font-semibold text-sm ">Post Property</span>
            </button>
            {/* Profile Dropdown */}
            <div
              className="relative hidden md:flex outline-none"
              ref={profileRef}
            >
              <FaUserCircle
                className={`text-2xl  outline-none text-white cursor-pointer bg-transparent rounded-full  p-0`}
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                tabIndex={0}
                role="button"
                aria-label="Toggle Profile Menu"
                onBlur={(e) => {
                  // If blur is not within the menu, close it
                  if (!profileRef.current.contains(e.relatedTarget)) {
                    setIsProfileOpen(false);
                  }
                }}
              />
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded shadow-lg text-sm z-[99999999]">
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    My Profile
                  </a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Settings
                  </a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Logout
                  </a>
                </div>
              )}
              {/* Mobile Hamburger */}
              <div className="aspect-square ml-2">
                <RiMenu3Fill
                  className={`text-2xl hidden  text-white cursor-pointer  ${
                    showStickySearch ? " md:flex " : "flex"
                  }`}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <MobileSidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
}
