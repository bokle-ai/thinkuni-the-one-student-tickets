import React, { useState } from "react";
import ProductCarousel from "./HeroCarousal";
import { Heart, ShoppingCart, ChevronDown } from "lucide-react";

const product = {
  name: "Holi Hai Graphic Print T-Shirt",
  brand: "Fashion Brand",
  price: 599,
  originalPrice: 999,
  discount: 40,
  description:
    "White cotton-blend t-shirt featuring a colorful 'Holi Hai' graphic print. Regular fit with round neck and short sleeves. Perfect for casual wear and festive occasions.",
  sizes: ["XS", "S", "M", "L", "XL"],
  colors: [
    { name: "White", hex: "#ffffff" },
    { name: "Black", hex: "#000000" },
    { name: "Red", hex: "#FF0000" },
    { name: "Blue", hex: "#0000FF" },
  ],
};

export default function HeroSection() {
  const [selectedSize, setSelectedSize] = useState(product.sizes[2]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value) => {
    setQuantity(value);
    setIsOpen(false);
  };

  return (
    <div className="max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="w-full flex justify-center">
          <ProductCarousel />
        </div>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl  font-[anton]">{product.name}</h1>
            <p className="text-gray-500">by {product.brand}</p>
          </div>
          <div>
            <div className="text-2xl font-bold">₹{product.price}</div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-green-600 font-medium">
                {product.discount}% OFF
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">inclusive of all taxes</p>
          </div>
          {/* Size Selection */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Select Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-8 w-8 text-xs flex items-center justify-center rounded-full border border-gray-300 cursor-pointer transition-all duration-200 ${
                      selectedSize === size
                        ? "bg-brand text-white"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-medium mb-2">Select Color</h3>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`h-6 w-6 rounded-full border-2 ${
                      selectedColor.name === color.name
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  ></button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="flex flex-col space-y-2">
              <h3 className="font-medium text-sm text-gray-700">Quantity</h3>
              <div className="relative">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex items-center justify-between  w-32 bg-white border border-gray-200 rounded-md py-2 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                >
                  <span>{quantity}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="absolute mt-1 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                          quantity === num
                            ? "bg-gray-50 text-brand"
                            : "text-gray-700"
                        }`}
                        onClick={() => handleSelect(num)}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex flex-1 items-center justify-center bg-brand text-white px-4 py-2 rounded-md hover:bg-brand/90">
              <ShoppingCart className="mr-2" size={20} />
              ADD TO BAG
            </button>
            <button className="flex flex-1 items-center bg-gray-950 text-white justify-center border px-4 py-2 rounded-md hover:bg-gray-900">
              <Heart className="mr-2" size={20} />
              WISHLIST
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
