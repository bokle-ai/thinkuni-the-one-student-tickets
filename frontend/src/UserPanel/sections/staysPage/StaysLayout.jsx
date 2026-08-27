import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import { ChevronDown, ChevronUp } from "lucide-react";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import StaysProductCard from "../../shared/StaysProductCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const StaysLayout = () => {
  const [sortBy, setSortBy] = useState("popular");
  const data = [
    {
      id: "acc001",
      name: "Sunshine Girls Hostel",
      type: "Hostel",
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.3",
      price: "8,500",
      location: "Koramangala, Bangalore",
      gender: "Female Only",
      occupancy: "2 & 3 Sharing",
      amenities: ["WiFi", "AC", "Laundry", "Food", "Power Backup", "CCTV"],
      offers: "First month ₹1000 off"
    },
    {
      id: "acc002",
      name: "Urban Nest PG",
      type: "PG",
      imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.7",
      price: "12,000",
      location: "HSR Layout, Bangalore",
      gender: "Co-ed",
      occupancy: "Single",
      amenities: ["WiFi", "AC", "Food", "Gym", "TV Room", "Housekeeping"],
      offers: null
    },
    {
      id: "acc003",
      name: "The Comfort Zone",
      type: "Coliving",
      imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.5",
      price: "15,000",
      location: "Indiranagar, Bangalore",
      gender: "Any Gender",
      occupancy: "Single & Sharing",
      amenities: ["WiFi", "AC", "Food", "Swimming Pool", "Game Room", "Workspace"],
      offers: "Book now pay later"
    },
    {
      id: "acc004",
      name: "Budget Boys PG",
      type: "PG",
      imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "3.9",
      price: "7,000",
      location: "BTM Layout, Bangalore",
      gender: "Male Only",
      occupancy: "3 & 4 Sharing",
      amenities: ["WiFi", "Food", "Power Backup"],
      offers: "No security deposit"
    },
    {
      id: "acc005",
      name: "Campus Connect Hostel",
      type: "Hostel",
      imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.2",
      price: "9,500",
      location: "Yelahanka, Bangalore",
      gender: "Female Only",
      occupancy: "2 & 3 Sharing",
      amenities: ["WiFi", "Food", "Library", "Transport", "CCTV", "Study Room"],
      offers: "Student discount"
    },
    {
      id: "acc006",
      name: "Executive Living Spaces",
      type: "Coliving",
      imageUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.8",
      price: "18,000",
      location: "Whitefield, Bangalore",
      gender: "Co-ed",
      occupancy: "Single",
      amenities: ["WiFi", "AC", "Food", "Gym", "Swimming Pool", "Parking", "Housekeeping", "Theatre Room"],
      offers: "Free first week"
    }
  ];
  const [error , setError] = useState(false);
  const [ErrorMessage ,  setErrorMessage] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const genres = [
    "All",
    "PG's",
    "Hostels",
    "Resorts",
    "Hotels",
    "Homestays",
    "Tours",
    "Road Trips",
    "Weekend Getaways",
    "Adventure Trips",
    "City Tours",
    "Pilgrimage",
    "Beach Stays",
    "Hill Station Retreats",
    "Turfs",
    "Camping Sites",
    "Luxury Stays",
    "Budget Stays",
    "Group Trips",
    "Solo Travel",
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.map((data, index) => (
        <StaysProductCard key={index} data={data} />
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
export default StaysLayout;

