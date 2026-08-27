import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import artistImg from "../assets/artistImg.png";

const ArtistDetail = () => {
  const artists = [
    {
      id: 1,
      name: "Vijay Antony",
      image: artistImg,
      bio: "Vijay Antony is a renowned artist known for his outstanding work in the music and film industry.",
    },
  ];

  return (
    <div className="p-5 max-w-[480px]">
      <h1 className="text-xl font-bold mb-4">Artist</h1>
      {artists.map((artist) => (
        <div
          key={artist.id}
          className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg shadow-sm"
        >
          {/* Artist Image */}
          <img
            src={artist.image}
            alt={artist.name}
            className="w-16 h-16 rounded-full object-cover"
          />

          {/* Artist Details */}
          <div className="flex-1">
            <h2 className="text-lg font-medium text-gray-900">{artist.name}</h2>
            <p className="text-sm text-gray-600">{artist.bio}</p>
          </div>

          {/* Forward Icon */}
          <a
            href="#"
            className="flex items-center gap-1 text-blue-500 font-semibold"
          >
            <span>View</span>
            <IoIosArrowForward />
          </a>
        </div>
      ))}
    </div>
  );
};

export default ArtistDetail;
