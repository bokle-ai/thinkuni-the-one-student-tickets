import React from "react";

const BannerImg = ({image}) => {
  return (
    <div className="w-full rounded-lg">
      <div className="w-full max-w-7xl">
      <img
        src={image}
        alt="Event banner for upcoming event"
        className="w-full rounded-lg h-auto"
        loading="lazy"
      />
      </div>
    </div>
  );
};

export default BannerImg;
