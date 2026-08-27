import {
  ShoppingBag, Coffee, BookOpen, Film, Briefcase, Home, 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CiYoutube, CiLinkedin, CiTwitter, CiInstagram } from "react-icons/ci";

export default function Footer() {
  const categories = [
    { name: 'Fashion', icon: <ShoppingBag size={24} />, description: 'Trendy outfits & accessories', route: "/fashion" },
    { name: 'Food', icon: <Coffee size={24} />, description: 'Tasty bites & gourmet options', route: "/food" },
    { name: 'Education', icon: <BookOpen size={24} />, description: 'Courses, Counselling and Training', route: "/education" },
    { name: 'Entertainment', icon: <Film size={24} />, description: 'Events, concerts and more', route: "/entertainment" },
    { name: 'Careers', icon: <Briefcase size={24} />, description: 'Internships and job listings', route: "/careers" },
    { name: 'Stays', icon: <Home size={24} />, description: 'PGs, Tours, Resort and Turfs', route: "/stays" },
  ];

  return (
    <>
    {/* Footer with Categories */}
    <footer className="bg-gray-900 text-white py-8 md:py-12 px-4 sm:px-6 font-[inter]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">THINKUNI</h3>
            <p className="text-gray-400 mb-4">
              Your one-stop destination for shopping, entertainment, education, and more.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:text-orange-300 transition duration-300 ease-in-out text-lg"><CiYoutube/></a>
              <a             
                href="https://www.instagram.com/thinkuni/"
                target="_blank"
                rel="noopener noreferrer" 
                className="bg-white/10 p-2 rounded-full hover:text-orange-300 transition duration-300 ease-in-out"><CiInstagram/></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:text-orange-300 transition duration-300 ease-in-out"><CiTwitter/></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:text-orange-300 transition duration-300 ease-in-out"><CiLinkedin/></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-4">Menu</h3>
            <ul className="space-y-2 text-gray-400">
              {categories.map((cat, i) => (
                <li key={i}>
                  <a href={cat.route} className="hover:text-orange-300 transition duration-300 ease-in-out">
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about-us" className="hover:text-orange-300 transition duration-300 ease-in-out">About Us</a></li>
              <li><a href="/contact-us" className="hover:text-orange-300 transition duration-300 ease-in-out">Contact Us</a></li>
              <li><a href="/vendor/perks" className="hover:text-orange-300 transition duration-300 ease-in-out">Become a Seller</a></li>
              <li><a href="/vendor/terms-and-conditions" className="hover:text-orange-300 transition duration-300 ease-in-out">Terms & Conditions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span>MS. Kovil street, Royapuram, Chennai 13</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📱</span>
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✉️</span>
                <span>support@thinkuni.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-center">
          <p className="text-gray-500 text-sm">
            © 2025 Thinkuni. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
    </>
);
}
