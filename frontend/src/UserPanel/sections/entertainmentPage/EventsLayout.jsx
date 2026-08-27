import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import { ChevronDown, ChevronUp } from "lucide-react";
import EntertainmentProductCard from "../../shared/EntertainmentProductCard";
import { getProductsEntertainment } from "../../../Webhooks/UserPanelAPI/entertainment";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Pagination from '@mui/material/Pagination';
import PreLoader from "../../shared/PreLoader";
import Stack from '@mui/material/Stack';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const EventsLayout = () => {
  const [sortBy, setSortBy] = useState("popular");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error , setError] = useState(false);
  const [ErrorMessage ,  setErrorMessage] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status , setStatus] = useState("active");  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const genres = [
    "All",
    "Arts & Culture",
    "Music & Concerts",
    "Movies & Screenings",
    "Sports & Fitness",
    "Gaming & Esports",
    "Workshops & Learning",
    "Food & Drinks",
    "Fairs & Festivals",
    "Meetups & Socials",
    "Special Events & Nightlife",
    "Science & Tech"
  ]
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
    setLoading(true);
    getProductsEntertainment(page , filterBy, limit, status)
      .then((response) => {
        setData(response.data.data);
        setLoading(false);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setErrorMessage(error);
        setData([]);
      });
  }, []);

  const PaginationhandleChange = (event, value) => {
    setPage(value);
    setLoading(true);
    getProductsEntertainment(value , filterBy, limit , status)
      .then((response) => {
        setLoading(false);
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setErrorMessage(error.message);
        setData([]);
      });
  };
    
  
  const handleChangeByFilter = (genre) => {
    const newFilterBy = genre === "All" ? "" : genre;
    setFilterBy(newFilterBy);
    setPage(1);
    setLoading(true);
    getProductsEntertainment(1, newFilterBy, limit, status)
      .then((response) => {
        setLoading(false);
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setErrorMessage(error.message);
        setData([]);
      });
  };


  return (
    <>
      {loading && (
      <div className="fixed inset-0 flex items-center justify-center  z-50">
        <PreLoader />
      </div>
      )}
    <div className={`container mx-auto md:px-4 py-6 ${
      loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
      }`}>
      {
        error && (
          <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
            <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
              {ErrorMessage}
            </Alert>
          </Snackbar>
        )
      }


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

    <div className="mb-8 items-center flex flex-row justify-center">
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


    {data.length === 0 ? (
    <div className="w-full h-48 flex items-center justify-center text-gray-600 font-semibold">
      No Events Found
    </div>
    ) : (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {data.map((event, index) => (
        <EntertainmentProductCard key={index} event={event} />
      ))}
    </div>
    )}

    <Stack spacing={2} className="mt-5 items-center">
      <Pagination count={totalPages} variant="outlined" onChange={PaginationhandleChange}/>
    </Stack>



    </div>
    </>
  );
};
const NextArrow = ({ onClick }) => {
  return (
    <button
      className="absolute top-1/2 right-[-25px] transform -translate-y-1/2 w-6 h-8 bg-[#FE7A00] hover:bg-orange-600 transition-all duration-200"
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
      className="absolute top-1/2 left-[-25px] transform -translate-y-1/2 w-6 h-8 bg-[#FE7A00] hover:bg-orange-600 transition-all duration-200"
      style={{
      clipPath: "polygon(100% 0%, 50% 50%, 100% 100%)",
      }} 
      onClick={onClick}
    >
      
    </button>
  );
};


export default EventsLayout;

