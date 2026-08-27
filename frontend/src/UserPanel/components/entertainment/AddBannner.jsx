import React from "react";
import SecondaryLogo from "/logos/secondaryLogo.png";
const AddBannner = () => {
  return (
    <div className="text-white bg-gradient-to-r from-[#2a5298] to-[#1e3c72] font-medium border-b border-gray-900 p-2">
      <div className="flex justify-center gap-3 items-center">
        <div>
          <span>ThinkUni has a new home.</span>
        </div>
        <div>
          <a href="#">
            <img
              src={SecondaryLogo}
              className="w-full h-12 filter grayscale-[100%] brightness-[100%]"
              alt=""
            />
          </a>
        </div>
        <div>
          <span>Download the app</span>
        </div>
      </div>
    </div>
  );
};

export default AddBannner;
