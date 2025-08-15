import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import SectionCarousel from "./components/SectionCarousel";
import PropertyCard from "../../components/PropertyCard";
import ProjectCard from "../../components/ProjectCard";
import { useHomeStore } from "../../stores/useHomestore";
import Search from "../../components/Search";
import PropertyCategoryCard from "../../components/PropertyCategoryCard";
import { propertyTypes } from "../../data/propertyType";
import Footer from "../../components/Footer";

const Home = () => {
  const { projects, properties, fetchListings } = useHomeStore();

  const [showStickySearch, setShowStickySearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const bannerHeight = 280; // adjust as per actual banner height
      setShowStickySearch(window.scrollY > bannerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetchListings();
  }, []);

  return (
    <div className="min-h-screen h-screen w-full ">
      <div className='bg-[url("/src/assets/images/1366-banner-1.jpg")] mb-16 relative flex-col bg-cover bg-center bg-no-repeat h-80 w-full flex  items-center justify-center'>
        <Navbar showStickySearch={showStickySearch} />
        {/* Place Search at bottom center and pull it outside the div */}
        <div
          className={`absolute md:w-2/3 hidden -bottom-16 left-1/2 transform -translate-x-1/2 ${
            !showStickySearch ? "lg:block" : " "
          }`}
        >
          <Search />
        </div>
      </div>
      <div className=" p-4 xl:px-52 ">
        <SectionCarousel
          title="Recommended Properties"
          subtitle="Specially Created For You"
          properties={properties}
          CardComponent={PropertyCard}
        />
        <SectionCarousel
          title="Recommended Projects"
          subtitle="The Most Searched Projects"
          desktopItems={3}
          properties={projects}
          CardComponent={ProjectCard}
        />
        <SectionCarousel
          title="Popular Properties"
          subtitle="The Most Searched Properties"
          properties={propertyTypes}
          CardComponent={PropertyCategoryCard}
        />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
