import React, { useState } from "react";
import logo from "/logos/primaryLogo.png";
import { IoSearchOutline, IoLocationOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = {
    leftLinks: ["Popular Events", "Free Events", "Today's Events"],
    rightLinks: ["List your works", "Become a Vendor"],
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-[#FFA500] via-[#f59d33] to-[#FFA500] text-white shadow-lg">
      <div className="flex justify-between items-center p-3 lg:px-20">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="logo" className="h-14 w-auto" />
        </Link>

        {/* Left Navigation Links (Desktop) */}
        <nav className="hidden lg:flex flex-row items-center gap-4">
          {navLinks.leftLinks.map((link, idx) => (
            <a
              key={idx}
              href="#"
              className="text-[13px] cursor-pointer font-semibold px-3 py-2 border border-white rounded-3xl hover:border-[#ffa734] hover:bg-white text-gray-50 hover:text-[#FF7A00] transition duration-200"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex gap-4 items-center">
          {/* Right Navigation Links (Desktop) */}
          <nav className="hidden xl:flex flex-row gap-4 items-center">
            {navLinks.rightLinks.map((link, idx) => (
              <a
                key={idx}
                href="#"
                className="text-[13px] font-semibold px-3 py-2 border border-white rounded-3xl hover:border-[#ffa734] hover:bg-white text-gray-50 hover:text-[#FF7A00] transition duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="hidden md:flex gap-5 items-center">
            <button className="hover:scale-110 transition">
              <IoSearchOutline size={30} />
            </button>
            <button className="hover:scale-110 transition">
              <IoLocationOutline size={30} />
            </button>
            <button className="hover:scale-110 transition">
              <CgProfile size={30} />
            </button>
          </div>

          {/* Hamburger Menu (Right Side) */}
          <button
            className="text-white lg:hidden"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <IoClose size={30} /> : <GiHamburgerMenu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <nav
        className={`lg:hidden bg-gradient-to-r from-[#FFA500] via-[#f59d33] to-[#FFA500] text-white shadow-lg transition duration-300 ${
          isMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-3 p-4">
          {navLinks.leftLinks.map((link, idx) => (
            <li key={idx}>
              <a
                href="#"
                className="block text-sm font-semibold px-3 py-2 hover:bg-white text-gray-50 hover:text-[#FF7A00] transition duration-200"
              >
                {link}
              </a>
            </li>
          ))}
          {navLinks.rightLinks.map((link, idx) => (
            <li key={idx}>
              <a
                href="#"
                className="block text-sm font-semibold px-3 py-2 hover:bg-white text-gray-50 hover:text-[#FF7A00] transition duration-200"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
