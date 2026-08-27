import React, { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";

const MenuDropdownWithModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const openModal = (item) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  // Sample menu items with images
  const menuItems = [
    {
      id: 1,
      image: "https://placehold.co/800x400/orange/white",
      avatar: { letter: "K", color: "purple" },
      title: "Image 1",
    },
    {
      id: 2,
      image: "https://placehold.co/800x400/orange/white",
      title: "Image 2",
    },
    {
      id: 3,
      image: "https://placehold.co/800x400/orange/white",
      avatar: { letter: "G", color: "green" },
      title: "Image 3",
    },
    {
      id: 4,
      image: "https://placehold.co/800x400/orange/white",
      title: "Image 4",
    },
  ];

  return (
    <div className="w-full max-w-[43rem]  py-4 ">
      {/* Menu Header */}
      <div className=" p-4 flex justify-between rounded-md border items-center">
        <div className="font-[anton] text-sm">Menu</div>

        {/* Dropdown Toggle */}
        <button onClick={toggleDropdown} className="focus:outline-none">
          {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>
      </div>

      {/* Dropdown Content */}
      {isOpen && (
        <div className="p-4 border-b border-r border-l rounded-md">
          <div className="grid grid-cols-4 gap-4">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="relative cursor-pointer"
                onClick={() => openModal(item)}
              >
                <div className="bg-gray-300 h-20 rounded-md flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={`Menu item ${item.id}`}
                    className="max-w-full max-h-full object-cover"
                  />
                </div>

                {/* Avatar overlay if present */}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-lg w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{selectedImage.title}</h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="relative">
              <img
                src={selectedImage.image.replace("120/80", "400/300")}
                alt={selectedImage.title}
                className="w-full h-64 object-contain"
              />

              {/* Avatar overlay if present */}
            </div>

            <div className="mt-4">
              <p className="text-gray-600">
                This is a larger view of the selected image.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuDropdownWithModal;
