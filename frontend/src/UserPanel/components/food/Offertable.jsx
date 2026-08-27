import React from "react";

const OfferTable = () => {
  const offers = [
    { day: "Sunday", offer: "10%" },
    { day: "Monday", offer: "12%" },
    { day: "Tuesday", offer: "Not Applicable" },
    { day: "Wednesday", offer: "Not Applicable" },
    { day: "Thursday", offer: "8%" },
    { day: "Friday", offer: "5%" },
    { day: "Saturday", offer: "20%" },
  ];

  return (
    <div className=" my-12 ">
      <div className="max-w-5xl  border rounded-lg   overflow-hidden shadow-md">
        <div className="bg-brand text-white font-semibold p-4 text-md text-center rounded-t-lg">
          Weekly Offers
        </div>
        <table className="w-full bg-gray-50 text-base  text-left">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="border-b px-6 py-2 text-sm font-bold">Day</th>
              <th className="border-b px-6 py-2 text-sm font-bold">Offer</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((item, index) => (
              <tr
                key={index}
                className={`border-b text-sm  text-gray-700 ${
                  index % 2 === 0 ? "bg-gray-100" : "bg-white"
                }`}
              >
                <td className="px-6 py-2 text-sm  font-semibold">{item.day}</td>
                <td className="px-6 py-2 text-sm  text-gray-600">
                  {item.offer}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OfferTable;
