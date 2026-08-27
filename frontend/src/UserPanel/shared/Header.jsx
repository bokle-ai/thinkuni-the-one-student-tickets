import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { UserRound, ShoppingCart, Heart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollableFeed from "react-scrollable-feed";
import useWishlistStore from "../store/wishlistStore";
const Header = () => {
  const { products } = useWishlistStore();
  const wishlistCount = products.length;

  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    "Education",
    "Fashion",
    "Food",
    "Entertainment",
    "Stays",
    "Careers",
  ];

  const myAccounttabs = [
    "My Orders",
    "Coupons",
    "Address",
    "Support",
    "Logout",
  ];

  const links = [
    "/my-orders",
    "/coupons",
    "/address",
    "/support",
    "/logout",
  ];

  return (
    <header className="bg-[#2c3e50] text-white font-bold text-md shadow-lg">
      <div className="flex justify-between items-center p-3 lg:px-20">
        {/* Logo and Hamburger */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link to="/" className="flex-shrink-0">
            <img
              src="/logos/primaryLogo.png"
              alt="logo"
              className="h-14 w-auto"
            />
          </Link>
        </div>

        {/* Search Bar */}
        <div className="hidden md:block flex-1 max-w-2xl mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
            />
            <button onClick={() => window.location.href = `/search?query=${searchQuery}`} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#FF7A00]">
              <IoSearchOutline size={20} />
            </button>
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/wishlist">
            <button className="hidden sm:flex flex-col items-center text-white hover:text-orange-300 relative">
              <div className="relative">
                <Heart />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1">Wishlist</span>
            </button>
          </Link>

          <Link to="/cart">
            <button className="hidden sm:flex flex-col items-center text-white hover:text-orange-300">
              <ShoppingCart />
              <span className="text-xs mt-1">Cart</span>
            </button>
          </Link>

          <Link to="/my-account">
            <button
              className="flex flex-col items-center text-white hover:text-orange-300"
              onClick={(e) => {
                const uuid = localStorage.getItem("uuid");
                if (!uuid) {
                  e.preventDefault();
                  window.location.href = "/sign-in";
                }
              }}
            >
              <UserRound />
              <span className="text-xs mt-1">Account</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-3 pb-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#FF7A00]">
            <IoSearchOutline size={20} />
          </button>
        </div>
      </div>

      {/* Categories - Desktop */}
      <nav className="hidden lg:block border-t border-orange-300">
        <div className="flex justify-center items-center px-4 py-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/${category.toLowerCase()}`}
              className="text-md font-semibold hover:text-orange-300 transition-colors"
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed inset-y-0 left-0 w-64 bg-white transform transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 h-full flex flex-col">
            <div className="sm:hidden flex justify-around mb-4">
              <Link to="/wishlist" onClick={() => setIsMenuOpen(false)}>
                <button className="flex flex-col items-center text-black">
                  <Heart size={24} />
                  <span className="text-xs mt-1">Wishlist</span>
                </button>
              </Link>

              <Link to="/cart" onClick={() => setIsMenuOpen(false)}>
                <button className="flex flex-col items-center text-black">
                  <ShoppingCart size={24} />
                  <span className="text-xs mt-1">Cart</span>
                </button>
              </Link>
            </div>

            {/* Scrollable Menu */}
            <div className="flex-1 overflow-hidden">
              <ScrollableFeed>
                {/* Categories */}
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/${category.toLowerCase()}`}
                    className="text-black hover:bg-white/10 px-4 py-2 rounded-lg transition-colors block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {category}
                  </Link>
                ))}

                <hr className="my-2" />

                {/* My Account */}
                {myAccounttabs.map((tab, index) => (
                  <Link
                    key={index}
                    to={links[index]}
                    className={`text-black hover:bg-white/10 px-4 py-2 rounded-lg transition-colors block ${
                      tab === "Logout" ? "text-red-600" : ""
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {tab}
                  </Link>
                ))}
              </ScrollableFeed>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
