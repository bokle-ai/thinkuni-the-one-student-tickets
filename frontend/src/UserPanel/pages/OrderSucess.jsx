import React from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import orderPlaced from "../../assets/error/orderplaced.jpg";
import { Link } from "react-router-dom";
const OrderSucess = () => {
  return (
    <div>
      <Header />
      <div className="flex  items-center justify-center bg-white">
        <div className="text-center py-10">
          <img
            src={orderPlaced}
            className="w-53 h-auto max-w-xs mx-auto object-contain"
            alt="Error"
          />
          <h2 className="text-3xl font-thin font-[anton] text-gray-800 mt-4">
            Your order is placed
          </h2>
          <div className="flex items-center justify-center my-4 gap-2">
            <Link
              to="/my-orders"
              className="block  rounded-lg bg-[#FE7A00] px-6 py-3 text-white text-lg font-semibold hover:bg-orange-600 transition"
            >
              View Order
            </Link>
            <Link
              to="/"
              className="block rounded-lg bg-[#FE7A00] px-6 py-3 text-white text-lg font-semibold hover:bg-orange-600 transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderSucess;
