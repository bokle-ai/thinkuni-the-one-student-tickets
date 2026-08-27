import React, { useState } from "react";

const SpecialOfferBanner = () => {
  const [offerDetails, setOfferDetails] = useState({
    title: "SPECIAL OFFER :",
    startDate: "03/17/2025",
    endDate: "04/17/2025",
    description: "Limited time 30% discount on all premium subscriptions!",
    imageUrl: "https://placehold.co/900x400/red/orange",
  });

  return (
    <div className="w-full max-w-[43rem] py-4">
      <div className="rounded-lg border  p-6 bg-gray-100 shadow-md">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="w-full md:w-1/2 pr-4">
            <h2 className="text-2xl font-bold mb-4">{offerDetails.title}</h2>

            <div className="mb-3">
              <p className="font-semibold">START DATE :</p>
              <p>{offerDetails.startDate}</p>
            </div>

            <div className="mb-3">
              <p className="font-semibold">END DATE :</p>
              <p>{offerDetails.endDate}</p>
            </div>

            <div className="mb-3">
              <p className="font-semibold">DESCRIPTION :</p>
              <p>{offerDetails.description}</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 mt-4 md:mt-0">
            <div className=" rounded-md h-48 flex items-center justify-center">
              <img
                src={offerDetails.imageUrl}
                alt="Special offer visual"
                className="max-w-full rounded-md max-h-full "
              />
            </div>
          </div>
        </div>

        {/* <div className="mt-4 flex justify-end">
          <div className="bg-gray-800 text-white px-4 py-2 rounded-md flex items-center">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-xs font-bold">K</span>
            </div>
            <div>
              <p className="text-sm">kavin TL • 1 mo. ago</p>
              <p className="text-xs font-bold">BANNER</p>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default SpecialOfferBanner;
