import { Calendar, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { FaUserGraduate, FaHeart } from "react-icons/fa";
import { addToWishlist, removeFromWishlist } from "../../Webhooks/UserPanelAPI/wishlist";
import useWishlistStore from "../store/wishlistStore";
import { useState } from "react";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

const EntertainmentProductCard = ({ event, key }) => {
  const user = "student";
  const { products, fetchWishlist } = useWishlistStore();

  const [isAuthenticated , setIsAuthenticated] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  
  const isLiked = products.some((item) => item._id === event._id);

  const setTime = (time) => {
    const [hour, minute] = new Date(time * 1000)
      .toISOString()
      .split("T")[1]
      .slice(0, 5)
      .split(":");

    const hours = (hour % 12) || 12;
    const ampm = hour >= 12 ? "PM" : "AM";

    return `${hours}:${minute} ${ampm}`;
  };

  const handleWishlist = async (data) => {
    const payload = {
      productId: data._id,
      productType: "EVENT",
    };
    const uuid = localStorage.getItem("uuid");
    if (!uuid) {
      setShowSnackbar(true);
      return;
    }
    setIsAuthenticated(true);
    try {
      await addToWishlist(payload);
      await fetchWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  const handleWishlistRemove = async (data) => {
    try {
      await removeFromWishlist(data._id);
      await fetchWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {
        showSnackbar && (
      <Snackbar
        open={showSnackbar}
        autoHideDuration={5000}
        onClose={() => setShowSnackbar(false)}
      >
        <Alert onClose={() => setShowSnackbar(false)} severity="error" sx={{ width: '100%' }}>
          Please login to add to wishlist
        </Alert>
      </Snackbar>
        )
      }   

      <div key={key} className="px-3 pb-4 focus:outline-none">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-transform transform hover:scale-[1.02] overflow-hidden flex flex-col">
          <Link to={`/entertainment/${event._id}`} className="no-underline text-inherit">
            <div className="relative h-40 w-full overflow-hidden">
              <img
                src={event.thumbnail}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              {event.isOfferProvided === true && (
                user === "student" ? (
                  <span className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs text-orange-700 font-semibold rounded-full shadow-sm flex gap-2">
                    <FaUserGraduate /> {event.offers.studentOffer}% off
                  </span>
                ) : (
                  <span className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs text-orange-700 font-semibold rounded-full shadow-sm">
                    {event.offers.offer}% off
                  </span>
                )
              )}
            </div>
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{event.eventName}</h2>
              <div className="flex items-center mb-2 text-gray-600">
                <Calendar className="mr-2 w-5 h-5" />
                <span>
                  {event.eventDate.startDate.split("T")[0]} | {setTime(event.eventTime.startTime)}
                </span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin className="mr-2 w-5 h-5" />
                {event.eventLocation.venueNotDecided === true ? (
                  <span>Venue Not Decided</span>
                ) : (
                  <span>{event.eventLocation.place}</span>
                )}
              </div>
            </div>
          </Link>
          <div className="flex justify-between items-center p-4 border-t">
            <div className="text-lg font-semibold">
              {event.isOfferProvided === true ? (
                user === "student" ? (
                  <>
                    <span className="line-through text-gray-500 text-sm">₹{event.ticketTypes[0].price}</span>
                    <span className="ml-2 text-black">₹{event.ticketTypes[0].studentPrice} onwards</span>
                  </>
                ) : (
                  <>
                    <span className="line-through text-gray-500 text-sm">₹{event.ticketTypes[0].price}</span>
                    <span className="ml-2 text-black">₹{event.ticketTypes[0].offerPrice} onwards</span>
                  </>
                )
              ) : (
                <>₹{event.ticketTypes[0].price} onwards</>
              )}
            </div>

            {isLiked ? (
              <button onClick={() => handleWishlistRemove(event)} className="flex items-center px-2 py-1 rounded-lg">
                <FaHeart className="mr-2 w-4 h-4 text-red-500" />
              </button>
            ) : (
              <button onClick={() => handleWishlist(event)} className="flex items-center px-2 py-1 rounded-lg">
                <Heart className="mr-2 w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default EntertainmentProductCard;




