import React, { useState } from "react";

const SubMenu = () => {
  const [activeTab, setActiveTab] = useState("product");

  const tabContent = {
    product: {
      label: "Product Details",
      content: (
        <div className="p-6 space-y-6">
          <h3 className="text-lg font-semibold">Holi Hai Graphic T-Shirt</h3>
          <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
            <li>Material: 100% Cotton</li>
            <li>Fit: Regular Fit</li>
            <li>Neck: Crew Neck</li>
            <li>Design: Holi Hai graphic print</li>
            <li>Wash Care: Machine wash cold, tumble dry low</li>
          </ul>
        </div>
      ),
    },
    vendor: {
      label: "Vendor Details",
      content: (
        <div className="p-6 space-y-6">
          <h3 className="text-lg font-semibold">Vendor Information</h3>
          <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
            <li>Manufacturer: ABC Clothing Pvt. Ltd.</li>
            <li>Origin: Made in India</li>
            <li>Sold By: XYZ Retailers</li>
            <li>Distributed by: Fashion Trends Ltd.</li>
            <li>Contact: support@xyzretailers.com</li>
          </ul>
        </div>
      ),
    },
    size: {
      label: "Size Chart",
      content: (
        <div className="py-7 flex justify-center">
          <img
            src="https://placehold.co/400x200"
            alt="Size chart"
            className="rounded-lg shadow-md"
          />
        </div>
      ),
    },
  };

  return (
    <div className="w-full max-w-[485px]  py-3 min-h-80  rounded-md border border-gray-200 bg-white shadow-sm">
      <div className="flex border-b border-gray-200">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-0 ${
              activeTab === tab
                ? "border-b-2 border-gray-900 text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tabContent[tab].label}
          </button>
        ))}
      </div>

      <div className="bg-white min-h-36">{tabContent[activeTab].content}</div>
    </div>
  );
};

export default SubMenu;
