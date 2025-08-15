import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import PropertyCard from "../../../components/PropertyCard";

const SectionCarousel = ({
  title,
  subtitle,
  properties = [],
  deviceType = "desktop",
  desktopItems = 4,
  laptopItems = 3,
  tabletItems = 2,
  mobileItems = 1,
  CardComponent = PropertyCard,
}) => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: desktopItems,
      slidesToSlide: 1,
    },
    laptop: {
      breakpoint: { max: 1024, min: 768 },
      items: laptopItems,
      slidesToSlide: 1,
    },
    tablet: {
      breakpoint: { max: 768, min: 640 },
      items: tabletItems,
      slidesToSlide: 1,
    },
    mobile: {
      breakpoint: { max: 640, min: 0 },
      items: mobileItems,
      slidesToSlide: 1,
    },
  };

  return (
    <div className="p-4 md:px-20">
      <h1 className="lg:text-3xl text-xl font-semibold mb-2">{title}</h1>
      <h5 className="text-gray-500 max-lg:text-sm lg:mb-6">{subtitle}</h5>

      <Carousel
        swipeable={true}
        draggable={deviceType === "mobile" ? true : false}
        responsive={responsive}
        ssr={true}
        infinite={false}
        autoPlay={deviceType === "mobile"}
        autoPlaySpeed={3000}
        keyBoardControl={true}
        customTransition="transform 500ms ease-in-out"
        transitionDuration={500}
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
        itemClass="px-2"
      >
        {properties.map((item, index) => (
          <CardComponent key={index} {...item} />
        ))}
      </Carousel>
    </div>
  );
};

export default SectionCarousel;
