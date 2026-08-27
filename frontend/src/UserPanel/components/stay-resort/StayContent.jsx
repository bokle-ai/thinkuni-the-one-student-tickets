import { useState } from "react";

const StayContent = () => {
  const [activeTab, setActiveTab] = useState("description");

  const toggleTabs = (tab) => {
    if (tab === "description") {
      setActiveTab("description");
    } else {
      setActiveTab("amenities");
    }
  };

  return (
    <div className="container my-12 mx-auto ">
      <div className="w-full ">
        <div className="toggle-tabs flex flex gap-4">
          <div
            className="flex justify-between items-center p-4 bg-gray-100 rounded-t-lg cursor-pointer"
            id="description-tab"
            onClick={() => toggleTabs("description")}
          >
            <p>Description</p>
          </div>
          <div
            className="flex justify-between items-center p-4 bg-gray-100 rounded-t-lg cursor-pointer"
            id="amenities-tab"
            onClick={() => toggleTabs("amenities")}
          >
            <p>Amenities / Guidelines</p>
          </div>
        </div>
        {activeTab === "description" ? (
          <div
            className="main-content bg-gray-200 p-4 rounded-b-lg"
            id="description-content"
          >
            <div className="description-content">
              <p className="text-lg font-semibold my-4">Description</p>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Doloribus quidem, quae, voluptas, quia, dolorum doloremque
                voluptatem voluptatum quas quos dolorem
              </p>
            </div>
          </div>
        ) : (
          <div
            className="main-content bg-gray-200 p-4 rounded-b-lg"
            id="amenities-content"
          >
            <div className="amenities-content">
              <p className="text-lg font-semibold my-4">
                Amenities / Guidelines
              </p>
              <p className="text-gray-600">
                Here are the amenities and guidelines for your stay. Please make
                sure to follow them.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StayContent;
