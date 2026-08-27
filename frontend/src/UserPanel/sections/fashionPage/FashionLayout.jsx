import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import { ChevronDown, ChevronUp } from "lucide-react";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import FashionProductCard from "../../shared/FashionProductCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FashionLayout = () => {
  const [sortBy, setSortBy] = useState("popular");
  const [data, setData] = useState([
    {
      id: 1,
      name: "T-Shirt | Regular-fit | Unisex | Sleeveless",
      imageUrl: "https://placehold.co/600x400?font=roboto",
      price: 49.99,
      rating: 4.9,
      edition: "Basketball Edition",
      sizes: [7, 8, 9, 10, 11], // Individual product sizes
      highlightedSize: 10,
      colors: ["red", "green", "yellow"], // Colors per product
      brand : "Adidas"
    },
    {
      id: 2,
      name: "Hoodie | Oversized | Unisex | Long-sleeve",
      imageUrl: "https://placehold.co/600x400?font=roboto",
      price: 59.99,
      rating: 4.7,
      edition: "Winter Edition",
      sizes: [5, 6, 7, 8],
      highlightedSize: 7,
      colors: ["black", "blue"],
      brand : "Adidas"
    },
    {
      id: 3,
      name: "Pant | Jeans | Women | Slim-fit",
      imageUrl: "https://placehold.co/600x400?font=roboto",
      price: 39.99,
      rating: 4.5,
      sizes: [30, 32, 34, 36],
      highlightedSize: 32,
      colors: ["blue", "gray"],
      brand : "Adidas"
    },
    {
      id: 4,
      name: "Shirt | Casual | Men | Long-sleeve",
      imageUrl: "https://placehold.co/600x400?font=roboto",
      price: 45.99,
      rating: 4.8,
      edition: "Casual Wear",
      sizes: [38, 40, 42],
      highlightedSize: 40,
      colors: ["white", "black"],
      brand : "Adidas"
    },
  ]);
  const [error , setError] = useState(false);
  const [ErrorMessage ,  setErrorMessage] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const genres = [
    "All",
    "Men's Fashion",
    "Women's Fashion",
    "Kid's Fashion",
    "Footwear",
    "Accessories",
    "Ethnic Wear",
    "Western Wear",
    "Casual Wear",
    "Formal Wear",
    "Sportswear",
    "Street Style",
    "Luxury Fashion",
    "Trending Styles",
    "Fashion Shows",
    "Fashion Tips",
    "Wardrobe Essentials",
    "Jewelry & Watches",
    "Makeup & Beauty",
    "Hairstyles",
    "Sustainable Fashion",
    "Seasonal Collections",
    "Styling Workshops",
    "Personal Styling",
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
        <FashionProductCard key={index} data={data} />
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
export default FashionLayout;

