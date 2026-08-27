import React, { useState,useEffect } from "react";
import {
  ChevronLeft,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Subheading from "../shared/Subheading";
import { Link, useNavigate } from "react-router-dom";
const Cart = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication on component mount
    const checkAuth = () => {
      const uuid = localStorage.getItem("uuid");
      if (!uuid) {
        navigate("/sign-in");
      } else {
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };
    
    checkAuth();
  }, [navigate]);

  // Initial cart items
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "Dell Optiplex 9020 Small Form Business",
      description: "Desktop Tower PC",
      price: 2.51,
      image: "https://placehold.co/100",
      quantity: 1,
      rating: 5,
      reviews: 65,
      selected: true,
    },
    {
      id: "2",
      name: "HP 24 All-in-One PC, Intel Core i3-1115G4,",
      description: "4GB RAM",
      price: 1.51,
      image: "https://placehold.co/100",
      quantity: 1,
      rating: 5,
      reviews: 65,
      selected: false,
    },
    {
      id: "3",
      name: 'Gateway 23.8" All-in-one Desktop, Fully',
      description: "Adjustable Stand",
      price: 3.51,
      image: "https://placehold.co/100",
      quantity: 1,
      rating: 5,
      reviews: 65,
      selected: false,
    },
  ]);

  // Calculate subtotal for a product
  const calculateSubtotal = (price, quantity) => {
    return (price * quantity).toFixed(2);
  };

  // Calculate cart totals
  const calculateTotals = () => {
    const subtotal = cartItems.reduce((total, item) => {
      return item.selected ? total + item.price * item.quantity : total;
    }, 0);

    return {
      subtotal: subtotal.toFixed(2),
      shipping: "Free",
      total: subtotal.toFixed(2),
    };
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Toggle item selection
  const toggleSelection = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  // Select all items
  const toggleSelectAll = (selected) => {
    setCartItems(cartItems.map((item) => ({ ...item, selected })));
  };

  // Continue shopping
  const continueShopping = () => {
    console.log("Continue shopping clicked");
    // Navigate to products page
  };

  // Proceed to checkout
  const proceedToCheckout = () => {
    console.log("Proceeding to checkout");
    // Navigate to checkout page
    navigate("/checkout");
  };

  const totals = calculateTotals();
  const allSelected =
    cartItems.length > 0 && cartItems.every((item) => item.selected);

  // Render star rating
  const renderStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ));
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div>
      </div>
    );
  }

  // Only render the cart if authenticated
  if (!isAuthenticated) {
    return null; // Don't render anything if not authenticated (redirect handled in useEffect)
  }

  return (
    <div>
      <Header />
      <div className="custom-container mx-auto px-4 py-8">
        <Subheading
          title="Shopping Cart"
          hideLinks={true}
          icon={ShoppingCart}
        />
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Header */}
              <div className="grid grid-cols-12 gap-4 p-4 border-b text-sm font-medium text-gray-600">
                <div className="col-span-6">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={(e) => toggleSelectAll(e.target.checked)}
                      id="select-all"
                      className="rounded border-gray-300"
                    />
                    <label htmlFor="select-all" className="text-sm font-medium">
                      Product
                    </label>
                  </div>
                </div>
                <div className="col-span-2 hidden md:block text-center">
                  Unit Price
                </div>
                <div className=" hidden md:block col-span-2 text-center ">
                  Quantity
                </div>
                <div className="col-span-1 text-center hidden md:block">
                  Subtotal
                </div>
                <div className="col-span-1 text-center hidden md:block">
                  Remove
                </div>
              </div>

              {/* Cart Items */}
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 border-b items-center"
                  >
                    <div className="sm:col-span-6 flex flex-col sm:flex-row items-center gap-4">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => toggleSelection(item.id)}
                        className="rounded border-gray-300"
                      />
                      <div className="w-20 h-20 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="object-contain w-full h-full"
                        />
                      </div>
                      <div className="text-center sm:text-left">
                        <h3 className="font-medium text-sm line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                        <div className="flex justify-center sm:justify-start mt-1">
                          {renderStars(item.rating)}
                          <span className="text-xs text-gray-500 ml-1">
                            ({item.reviews})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-2 text-center font-medium">
                      ${item.price.toFixed(2)}
                    </div>

                    <div className="sm:col-span-2 flex justify-center sm:justify-start">
                      <button
                        className="w-8 h-8 flex items-center justify-center border rounded-l-md"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus className="w-4 h-4 text-gray-600" />
                      </button>
                      <div className="w-10 h-8 flex items-center justify-center border-t border-b">
                        {item.quantity}
                      </div>
                      <button
                        className="w-8 h-8 flex items-center justify-center border rounded-r-md"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>

                    <div className="sm:col-span-1 text-center font-medium">
                      ${calculateSubtotal(item.price, item.quantity)}
                    </div>

                    <div className="sm:col-span-1 text-center">
                      <button
                        className="text-red-600 hover:text-red-800"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <div className="flex justify-center mb-4">
                    <ShoppingBag className="w-12 h-12 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Looks like you haven't added anything to your cart yet.
                  </p>
                  <button
                    className="px-4 py-2 bg-brand text-white rounded-md hover:bg-brand/90"
                    onClick={continueShopping}
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Buttons */}
            {cartItems.length > 0 && (
              <div className="flex justify-between gap-2 md:gap-5 mt-6">
                <Link
                  to={"/"}
                  className=" px-3 py-2 border text-xs sm:text-sm md:text-base border-gray-300 rounded-md flex items-center gap-2 hover:bg-gray-50"
                  onClick={continueShopping}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Continue shopping
                </Link>
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-medium mb-6">Order Summary</h2>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${totals.subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium text-green-600">
                      {totals.shipping}
                    </span>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-800 font-medium">Total</span>
                      <span className="font-bold text-lg">${totals.total}</span>
                    </div>
                  </div>

                  <button
                    className="w-full bg-brand hover:bg-brand/90 text-white py-3 rounded-md"
                    onClick={proceedToCheckout}
                  >
                    Proceed To Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
