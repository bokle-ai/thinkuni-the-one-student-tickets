import { useState, useEffect } from "react";
import { Star, ArrowLeft } from "lucide-react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Subheading from "../shared/Subheading";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { CreditCard } from "lucide-react";

const CheckoutPage = () => {
  // Form state
  const [formData, setFormData] = useState({
    email: "",
    newsletter: false,
    firstName: "",
    lastName: "",
    address1: "",
    address2: "",
    country: "",
    city: "",
    postCode: "",
    company: "",
    phone: "",
    additionalInfo: "",
  });
  const navigate = useNavigate(); // Initialize navigation

  // Cart items
  const [cartItems] = useState([
    {
      id: 1,
      name: 'Gateway 23.8" All-in-one Desktop',
      description: "Fully Adjustable Stand",
      price: 2.51,
      quantity: 1,
      rating: 5,
      reviews: 65,
      image: "https://placehold.co/100",
    },
    {
      id: 2,
      name: "HP 24 All-in-One PC",
      description: "Intel Core i3-1115G4, 4GB RAM",
      price: 1.51,
      quantity: 1,
      rating: 5,
      reviews: 65,
      image: "https://placehold.co/100",
    },
    {
      id: 3,
      name: "Dell Optiplex 9020 Small Form",
      description: "Business Desktop Tower PC",
      price: 3.51,
      quantity: 1,
      rating: 5,
      reviews: 65,
      image: "https://placehold.co/100",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "Are you sure? Your payment will be canceled.";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    const handlePopState = (event) => {
      event.preventDefault();
      setShowModal(true);
      setPendingNavigation(() => () => navigate(-1)); // Store back navigation
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [navigate]);

  const confirmNavigation = () => {
    setShowModal(false);
    if (pendingNavigation) {
      pendingNavigation();
    }
  };

  const cancelNavigation = () => {
    setShowModal(false);
    setPendingNavigation(null);
    window.history.pushState(null, "", window.location.pathname);
  };

  const handleNavigation = (action) => {
    setShowModal(true);
    setPendingNavigation(() => action);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Calculate totals
  const calculateTotals = () => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return {
      subtotal: subtotal.toFixed(2),
      shipping: "Free",
      total: subtotal.toFixed(2),
    };
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    navigate("/checkout"); // Navigate to checkout page
  };

  // Render star rating
  const renderStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ));
  };

  const totals = calculateTotals();

  return (
    <div>
      <Header />
      <div className="custom-container mx-auto py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Checkout Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit}>
              {/* Contact Information */}
              <Subheading
                title="Checkout"
                hideLinks={true}
                icon={CreditCard}
              />
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium">Contact information</h2>
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email*"
                  className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-brand"
                  required
                />
              </div>
              {/* Shipping Address */}
              <div className="mb-8">
                <h2 className="text-lg font-medium mb-4">Shipping address</h2>
                <div className="grid grid-cols-2 gap-4 mb-4 sm:grid-cols-1">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First name*"
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-brand"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last name*"
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-brand"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="address1"
                  value={formData.address1}
                  onChange={handleInputChange}
                  placeholder="Address 1*"
                  className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-brand"
                  required
                />
                <input
                  type="text"
                  name="address2"
                  value={formData.address2}
                  onChange={handleInputChange}
                  placeholder="Address 2"
                  className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-brand"
                />
                <div className="grid grid-cols-2 gap-4 mb-4 sm:grid-cols-1">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City*"
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-brand"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="postCode"
                  value={formData.postCode}
                  onChange={handleInputChange}
                  placeholder="PostCode / ZIP*"
                  className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-brand"
                  required
                />
                <div className="grid grid-cols-2 gap-4 mb-4 sm:grid-cols-1">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone*"
                    className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-brand"
                    required
                  />
                </div>
                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleInputChange}
                  placeholder="Additional information"
                  className="w-full p-3 border rounded-lg h-32 resize-none focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
              {/* Action Buttons */}
              <div className="flex justify-between items-center flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => handleNavigation(() => navigate(-1))}
                  className="flex items-center gap-2 text-brand hover:text-brand/90 focus:outline-none"
                  aria-label="Return to Cart"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Return to Cart
                </button>
                <button
                  type="submit"
                  className="bg-brand text-white px-6 py-3 rounded-lg hover:bg-brand/90 focus:outline-none"
                  aria-label="Pay Now"
                >
                  Pay Now
                </button>
              </div>
            </form>
          </div>
          {/* Right Column - Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-sm">
              <h2 className="text-lg font-medium mb-6">Your Order</h2>
              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-2 items-center ">
                    {/* Product Image */}
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-20 h-20 object-contain "
                      loading="lazy"
                    />
                    {/* Product Details */}
                    <div className="flex-grow pl-px">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="flex">{renderStars(item.rating)}</div>
                        <span className="text-xs text-gray-500 ml-1">
                          ({item.reviews})
                        </span>
                      </div>
                    </div>
                    {/* Price and Quantity */}
                    <div className="text-right">
                      <div className="text-gray-600">x{item.quantity}</div>
                      <div className="font-medium">${item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Order Summary */}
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
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-md w-full mx-auto">
            <p className="mb-4">Are you sure? Your payment will be canceled.</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={confirmNavigation}
                className="bg-red-500 text-white px-4 py-2 rounded w-full sm:w-auto focus:outline-none"
                aria-label="Confirm Navigation"
              >
                Yes, Go Back
              </button>
              <button
                onClick={cancelNavigation}
                className="bg-gray-300 px-4 py-2 rounded w-full sm:w-auto focus:outline-none"
                aria-label="Cancel Navigation"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default CheckoutPage;