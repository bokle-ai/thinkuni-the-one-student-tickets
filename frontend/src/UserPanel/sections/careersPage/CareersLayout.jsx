import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import { ChevronDown, ChevronUp } from "lucide-react";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import CareersProductCard from "../../shared/CareersProductCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CareersLayout = () => {
  const [sortBy, setSortBy] = useState("popular");
  const [data, setData] = useState([
    {
      id: 1,
      title: "Magento Developer",
      company: "Jobcy Technology Pvt.Ltd",
      logo: "https://via.placeholder.com/50", // Replace with actual logo URLs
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
      logo: "https://via.placeholder.com/50", // Replace with actual logo URLs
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
      logo: "https://via.placeholder.com/50", // Replace with actual logo URLs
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
      logo: "https://via.placeholder.com/50", // Replace with actual logo URLs
      salary: "$500/ Month",
      experience: "Min. 1 Year",
      role: "Developer",
      description:
        "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
      postedTime: "2 min ago",
      buttonText: "Apply Now",
    },
    {
      id: 5,
      title: "Magento Developer",
      company: "Jobcy Technology Pvt.Ltd",
      logo: "https://via.placeholder.com/50", // Replace with actual logo URLs
      salary: "$500/ Month",
      experience: "Min. 1 Year",
      role: "Developer",
      description:
        "As a Product Designer, you will work within a Product Delivery Team fused with UX, engineering, product and data talent.",
      postedTime: "2 min ago",
      buttonText: "Apply Now",
    },
]);
  const [error , setError] = useState(false);
  const [ErrorMessage ,  setErrorMessage] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const genres = [
    "All",
    "Internship",
    "Inplant Training",
    "Freelance",
    "Part Time",
    "Full Time",
    "Remote Jobs",
    "On-Campus Jobs",
    "Research Assistant",
    "Teaching Assistant",
    "Startup Roles",
    "Hackathons",
    "Volunteering",
    "Project-Based",
    "Campus Ambassador",
    "Mentorship Programs",
  ];
  
  const [limit, setLimit] = useState(10);
  const [filterBy, setFilterBy] = useState("");
  const settings = {
    infinite: false, // Stops looping at the end
    speed: 500,
    slidesToShow: 5, // Adjust based on screen size
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />, // Enables prev/next buttons
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  useEffect(() => {
    // Fetch data when the component mounts
  }, []);

  const PaginationhandleChange = (event, value) => {
    setPage(value);
    //write fetchdata funtion
  };
    
  
  const handleChangeByFilter = (genre) => {
    const newFilterBy = genre === "All" ? "" : genre;
    setFilterBy(newFilterBy);
    setPage(1);
    //write fetchdata funtion
  };


  return (
    <div className="container mx-auto md:px-4 py-6">
      {
        error && (
          <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
            <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
              {ErrorMessage}
            </Alert>
          </Snackbar>
        )
      }
      {/** testing */}
           <div className="mb-8 px-4">
            <Title fontSize="text-lg text-center" text="Categories" />
            <Slider {...settings} className="relative">
              {genres.map((genre) => (
                <div key={genre} className="px-2">
      
                  <button
                    onClick={() => handleChangeByFilter(genre)}
                    className={`rounded-xl border text-xs font-semibold transition-all duration-200 w-full h-[35px] ${
                      filterBy === genre
                      ? "bg-brand text-white border-brand hover:bg-brand/90"
                        : "bg-white text-gray-600 border-gray-300 hover:border-brand hover:text-brand"   
                    }`}
                  >
                    {genre} ({0})
                  </button>
                </div>
              ))}
            </Slider>
          </div>
          {/** testing */}

      <div className="mb-8 flex flex-row justify-center items-center">
        <div className="flex items-center gap-4">
          <Title fontSize="text-lg " text="Sort By" />
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              onFocus={() => setIsDropdownOpen(true)}
              onBlur={() => setIsDropdownOpen(false)}
              className="appearance-none bg-white text-gray-600 font-semibold border border-gray-300 rounded-lg px-4 py-2 pr-10 hover:border-brand focus:outline-none focus:border-brand transition-all duration-200"
            >
              <option value="latest">Latest</option>
              <option value="rating">Rating</option>
              <option value="popular">Popular</option>
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              {isDropdownOpen ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown size={18} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 w-full">
        {data.map((data, index) => (
          <CareersProductCard key={index} data={data} />
        ))}
    </div>

    <Stack spacing={2} className="mt-5 items-center">
      <Pagination count={totalPages} variant="outlined" onChange={PaginationhandleChange}/>
    </Stack>



    </div>
  );
};

const NextArrow = ({ onClick }) => {
  return (
    <button
      className="absolute top-1/2 right-[-25px] transform -translate-y-1/2 w-6 h-8 bg-orange-500 hover:bg-orange-600 transition-all duration-200"
      style={{
      clipPath: "polygon(0% 0%, 50% 50%, 0% 100%)",
      }}
      onClick={onClick}
    >
      
    </button>
  );
};


const PrevArrow = ({ onClick }) => {
  return (
    <button
      className="absolute top-1/2 left-[-25px] transform -translate-y-1/2 w-6 h-8 bg-orange-500 hover:bg-orange-600 transition-all duration-200"
      style={{
      clipPath: "polygon(100% 0%, 50% 50%, 100% 100%)",
      }} 
      onClick={onClick}
    >
      
    </button>
  );
};
export default CareersLayout;

