import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import CareersProductCard from "../../shared/CareersProductCard";
import { Briefcase } from "lucide-react";

const NextArrow = ({ onClick }) => {
    return (
      <button
        className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    );
  };

const PrevArrow = ({ onClick }) => {
    return (
        <button
        className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Previous slide"
        >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        </button>
    );
};


export default function CareersCarousel(){
    const settings = {
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
          { breakpoint: 1280, settings: { slidesToShow: 4 } },
          { breakpoint: 1024, settings: { slidesToShow: 3 } },
          { breakpoint: 768, settings: { slidesToShow: 2 } },
          { breakpoint: 480, settings: { slidesToShow: 1 } },
        ],
    };
    const [data, setData] = useState([
        {
        id: 1,
        title: "Magento Developer",
        company: "Jobcy Technology Pvt.Ltd",
        logo: "https://placehold.co/400x400?font=roboto", // Replace with actual logo URLs
        salary: "$500/ Month",
        experience: "Min. 1 Year",
        role: "Developer",
        description:
            "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
        postedTime: "2 min ago",
        buttonText: "Apply Now",
        },
        {
        id: 2,
        title: "Marketing Director",
        company: "Jobcy Technology Pvt.Ltd",
        logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
        salary: "$850/ Month",
        experience: "Min. 3 Year",
        role: "Director",
        description:
            "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
        postedTime: "15 days ago",
        buttonText: "Apply Now",
        },
        {
        id: 3,
        title: "Magento Developer",
        company: "Jobcy Technology Pvt.Ltd",
        logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
        salary: "$780/ Month",
        experience: "0 - 1 Year",
        role: "Developer",
        description:
            "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
        postedTime: "2 hrs ago",
        buttonText: "Apply Now",
        },
        {
          id: 4,
          title: "Magento Developer",
          company: "Jobcy Technology Pvt.Ltd",
          logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
          salary: "$780/ Month",
          experience: "0 - 1 Year",
          role: "Developer",
          description:
              "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
          postedTime: "2 hrs ago",
          buttonText: "Apply Now",
        },
        {
          id: 5,
          title: "Magento Developer",
          company: "Jobcy Technology Pvt.Ltd",
          logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
          salary: "$780/ Month",
          experience: "0 - 1 Year",
          role: "Developer",
          description:
              "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
          postedTime: "2 hrs ago",
          buttonText: "Apply Now",
        },
        {
          id: 6,
          title: "Magento Developer",
          company: "Jobcy Technology Pvt.Ltd",
          logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
          salary: "$780/ Month",
          experience: "0 - 1 Year",
          role: "Developer",
          description:
              "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
          postedTime: "2 hrs ago",
          buttonText: "Apply Now",
        },
        {
          id: 7,
          title: "Magento Developer",
          company: "Jobcy Technology Pvt.Ltd",
          logo: "https://placehold.co/600x400?font=roboto", // Replace with actual logo URLs
          salary: "$780/ Month",
          experience: "0 - 1 Year",
          role: "Developer",
          description:
              "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
          postedTime: "2 hrs ago",
          buttonText: "Apply Now",
        },
    ]);

    return (
      <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative ml-14">
              <Briefcase size={24} className="inline-block mr-2" />Careers
              <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
            </h2>
            
            <Link to="/fashion" className="text-md font-[anton] text-brand hover:underline mr-14">View All</Link>
          </div>
          
          <div className="relative px-8">
            <Slider {...settings}>
              {data.map((data, index) => (
                <CareersProductCard key={index} data={data} />
              ))}
            </Slider>
          </div>
        </div>
      </section>

    )
}