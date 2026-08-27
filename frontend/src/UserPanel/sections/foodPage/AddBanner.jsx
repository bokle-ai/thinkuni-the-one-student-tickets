import React from "react";

const AdBanner = () => {
  return (
    <div className="bg-gradient-to-b my-12 min-h-96 from-orange-600 to-orange-900 text-white p-8 rounded-2xl flex flex-col md:flex-row justify-between items-center shadow-lg max-w-6xl mx-auto">
      {/* Left Section */}
      <div className="max-w-md">
        <h2 className="text-4xl font-bold">DISCOVER NEW EXPERIENCES</h2>
        <p className="mt-2 text-lg italic opacity-80">
          The best of events, movies, dining, and everything you love
        </p>
      </div>

      {/* QR Code Section */}
      <div className="mt-6 md:mt-0 text-center">
        <div className="bg-white p-4 rounded-xl">
          <img src="/path-to-qr-code.png" alt="QR Code" className="w-24 h-24" />
        </div>
        <p className="mt-2 font-bold">DOWNLOAD THE APP</p>
      </div>
    </div>
  );
};

export default AdBanner;
