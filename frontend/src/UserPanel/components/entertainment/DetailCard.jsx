import React, { useState, useEffect } from "react";
import { CiLocationOn, CiBookmark } from "react-icons/ci";
import { MdOutlineDateRange } from "react-icons/md";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
const DetailCard = ({detailCard}) => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const user = "student";

  const { eventId } = useParams();


  // Function to check if the device is mobile or tablet
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Check on mount
    checkIfMobile();

    // Add scroll event listener for sticky behavior
    const handleScroll = () => {
      if (isMobile) {
        const scrollPosition = window.scrollY;
        setIsSticky(scrollPosition > 300);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("resize", checkIfMobile);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile]);

  return (
    <>
      <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg px-4 py-6">
        <article className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-[anton] uppercase text-gray-900">
              {detailCard.eventName}
            </h1>
            <div className="text-lg space-y-3">
              <p className="text-gray-600 flex items-center gap-1">
                <CiBookmark aria-hidden="true" />
                {detailCard.eventTag[0]} | {detailCard.eventTag[1]} 
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <MdOutlineDateRange aria-hidden="true" />
                {detailCard.eventDate}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <CiLocationOn aria-hidden="true" />
                {
                  detailCard.venueNotDecided ? "Venue Not Decided" : detailCard.eventLocation
                }
              </p>
            </div>
          </div>

          {/* Desktop Pricing and Buy Button */}
          {!isMobile && (
            <div className="flex justify-between items-center">
              <div className="text-left">
                <p className="text-sm text-gray-500">Starts from</p>
                <p className="flex items-center gap-1 font-[anton] text-md text-heading">
                {detailCard.isOfferProvided === true ? (
                  user === "student" ? (
                    <>
                      <span className="line-through text-gray-500 text-sm mt-2">₹{detailCard.ticketTypes.price}</span>
                      <span className="ml-2 text-black text-xl ">₹{detailCard.ticketTypes.studentPrice}</span>
                    </>
                  ) : (
                    <>
                      <span className="line-through text-gray-500 text-sm mt-2">₹{detailCard.ticketTypes.price}</span>
                      <span className="ml-2 text-black">₹{detailCard.ticketTypes.offerPrice}</span>
                    </>
                  )
                ) : (
                  <span className="text-black text-md mt-2">₹{detailCard.ticketTypes.price} onwards</span>
                )}
                </p>
              </div>
              <Link
                to={`/entertainment/buy-ticket/${eventId}`}
                className="bg-black text-sm self-end text-white font-bold py-2 px-3 rounded uppercase tracking-wide hover:bg-gray-800 transition-colors"
              >
                Book Tickets
              </Link>
            </div>
          )}
        </article>
        
      </div>

      {/* Mobile Sticky Pricing and Buy Button */}
      {isMobile && (
        <div
          className={`${
            isSticky
              ? "fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 transition-transform duration-300"
              : "relative bg-white mb-4"
          } p-4 border-t border-gray-200`}
        >
          <div className="flex justify-between items-center">
            <div className="text-left">
              <p className="text-sm text-gray-500">Starts from</p>
              <p className="flex items-center gap-1 font-[anton] text-lg text-heading">
                
                {detailCard.isOfferProvided === true ? (
                  user === "student" ? (
                    <>
                      <span className="line-through text-gray-500 text-sm mt-2">₹{detailCard.ticketTypes.price}</span>
                      <span className="ml-2 text-black text-xl">₹{detailCard.ticketTypes.studentPrice}</span>
                    </>
                  ) : (
                    <>
                      <span className="line-through text-gray-500 text-sm">₹{detailCard.ticketTypes.price}</span>
                      <span className="ml-2 text-black">₹{detailCard.ticketTypes.offerPrice}</span>
                    </>
                  )
                ) : (
                  <span className="text-black text-md mt-2">₹{detailCard.ticketTypes.price} ONWARDS</span>
                )}  
              </p>
            </div>
            <Link
              to={`/entertainment/buy-ticket/${eventId}`}
              className="bg-black text-sm text-white font-bold py-2 px-3 rounded uppercase tracking-wide hover:bg-gray-800 transition-colors"
            >
              Book Tickets
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default DetailCard;
