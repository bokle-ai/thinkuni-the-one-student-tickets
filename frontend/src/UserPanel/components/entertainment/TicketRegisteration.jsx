import React, { useState } from "react";
import { Minus, Plus, Ticket } from "lucide-react";
import Subheading from "../../shared/Subheading";
import { Link } from "react-router-dom";

const TicketRegistration = ({data,eventId}) => {
  const user = "student";

  const [ticketQuantities, setTicketQuantities] = useState({
    eventId: eventId,
  });

  const handleQuantityUpdate = (ticketType, increment) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setTicketQuantities((prev) => {
      const currentQuantity = prev[ticketType] || 0;
      const maxQuantity = 10;
      
      const newQuantity = Math.max(0, Math.min(maxQuantity, currentQuantity + increment));
      return { ...prev, [ticketType]: newQuantity};
    });
  };

  const totalAmount = data.ticketTypes.reduce((sum, ticket) => {
    let price = 0;
  
    if (data.isOfferProvided === true) {
      if (user === "student") {
        price = ticket.studentPrice;
      } else {
        price = ticket.offerPrice;
      }
    } else {
      price = ticket.price;
    }
  
    return sum + (ticketQuantities[ticket.type] || 0) * price;
  }, 0);

  return (
    <div className="max-w-6xl mx-auto my-16 border rounded-lg shadow-md p-6">
      <Subheading title="Ticket Registration" hideLinks={true} icon={Ticket} />
      {data.ticketTypes.map((ticket, index) => (
        <div key={ticket.id} className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">{ticket.type.toUpperCase()}</h3>
              {/* <p className="text-gray-600">₹{ticket.price}</p> */}
              {data.isOfferProvided === true ? (
                user === "student" ? (
                  <>
                    <span className="line-through text-gray-500 text-sm">₹{ticket.price}</span>
                    <span className="ml-2 text-black">₹{ticket.studentPrice}</span>
                  </>
                ) : (
                  <>
                    <span className="line-through text-gray-500 text-sm">₹{ticket.price}</span>
                    <span className="ml-2 text-black">₹{ticket.offerPrice}</span>
                  </>
                )
              ) : (
                <>₹{ticket.price}</>
              )}
            </div>
            {!ticketQuantities[ticket.type] ? (
              <button
                onClick={handleQuantityUpdate(ticket.type, 1)}
                className="bg-gray-200 text-black py-1 px-4 rounded-lg"
              >
                ADD
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleQuantityUpdate(ticket.type, -1)}
                  className="p-1 rounded-full bg-gray-200"
                >
                  <Minus size={18} />
                </button>
                <span>{ticketQuantities[ticket.type]}</span>
                <button
                  onClick={handleQuantityUpdate(ticket.type, 1)}
                  className="p-1 rounded-full bg-gray-200"
                  disabled={ticketQuantities[ticket.type] >= ticket.quantity}
                >
                  <Plus size={18} />
                </button>
              </div>
            )}
          </div>
          <p className="text-gray-500 text-sm mt-2">{ticket.description}</p>
          {index < data.ticketTypes.length - 1 && <div className="border-t mt-10"></div>}
        </div>
      ))}
      <div className="border-t mt-6 pt-4 flex justify-between items-center">
        <span className="text-lg font-semibold">Total: ₹{totalAmount}</span>
        <Link
          to={"/cart"}
          className={`py-2 px-6 rounded text-white ${
            totalAmount > 0
              ? "bg-neutral-900 hover:bg-neutral-800 transition duration-200"
              : "bg-gray-300 cursor-not-allowed"
          }`}
          disabled={totalAmount === 0}
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
};

export default TicketRegistration;
