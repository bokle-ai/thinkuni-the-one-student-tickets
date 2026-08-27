import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Utensils, GraduationCap, Building, Film, Briefcase } from "lucide-react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Subheading from "../shared/Subheading";

import useWishlistStore from "../store/wishlistStore";
import FashionWishlist from "../components/wishlist/fashionWishlist";
import FoodWishlist from "../components/wishlist/foodWishlist";
import EducationWishlist from "../components/wishlist/educationWishlist";
import StaysWishlist from "../components/wishlist/staysWishlist";
import EntertainmentWishlist from "../components/wishlist/entertainmentWishlist";
import CareersWishlist from "../components/wishlist/careersWishlist";
import PreLoader from "../shared/PreLoader";

const Wishlist = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Fashion");

  const { fetchWishlist, categorizedProducts, isLoading } = useWishlistStore();

  const categories = [
    { id: "Fashion", name: "Fashion", icon: <ShoppingBag className="h-4 w-4" /> },
    { id: "Food", name: "Food", icon: <Utensils className="h-4 w-4" /> },
    { id: "Education", name: "Education", icon: <GraduationCap className="h-4 w-4" /> },
    { id: "Stays", name: "Stays", icon: <Building className="h-4 w-4" /> },
    { id: "Entertainment", name: "Entertainment", icon: <Film className="h-4 w-4" /> },
    { id: "Careers", name: "Careers", icon: <Briefcase className="h-4 w-4" /> }
  ];

  useEffect(() => {
    const uuid = localStorage.getItem("uuid");
    if (!uuid) {
      navigate("/sign-in");
    } else {
      setIsAuthenticated(true);
      fetchWishlist();
    }
  }, [navigate, fetchWishlist]);

  if (!isAuthenticated) return null;

  if(isLoading){          
    return (
      <div className="fixed inset-0 flex items-center justify-center  z-50">
        <PreLoader />
      </div>
    )
  }

  const components = {
    Fashion: <FashionWishlist products={categorizedProducts.Fashion} />,
    Food: <FoodWishlist products={categorizedProducts.Food} />,
    Education: <EducationWishlist products={categorizedProducts.Education} />,
    Stays: <StaysWishlist products={categorizedProducts.Stays} />,
    Entertainment: <EntertainmentWishlist products={categorizedProducts.Entertainment} />,
    Careers: <CareersWishlist products={categorizedProducts.Careers} />,
  };

  return (
    <div>
      <Header />
      <div className="custom-container mx-auto px-4 py-8">
        <Subheading title="Wishlist" hideLinks={true} icon={Heart} />
        <div className="bg-white shadow-sm rounded-lg p-4 mb-6 border border-gray-200">
          <div className="flex flex-nowrap overflow-x-auto p-2 gap-2 -mx-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center justify-center whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all font-medium ${
                  activeCategory === category.id
                    ? "bg-orange-100 text-orange-700 border-orange-200 border"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-100 border"
                }`}
              >
                <span className={`mr-2 ${activeCategory === category.id ? "text-orange-700" : "text-gray-500"}`}>
                  {category.icon}
                </span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {components[activeCategory]}
      </div>
      <Footer />
    </div>
  );
};

export default Wishlist;






