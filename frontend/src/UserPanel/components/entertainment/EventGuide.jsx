import React, { useEffect, useState } from "react";
import { IoLanguageOutline } from "react-icons/io5";
import { LuTimer } from "react-icons/lu";
import { BsInfoCircle } from "react-icons/bs";
import InfoModal from "../../shared/InfoModal";
import Title from "../../shared/Title";

const EventGuide = ({ data }) => {
  return (
    <div className="w-full lg:w-2/3  py-4">
        <div className="w-full h-[2px] my-4 bg-[#F3F3F5]"></div>

        {/* Header */}
        <div className="flex justify-between items-center">
          <Title fontSize="text-2xl mb-4" text="Event Guide" />
          <InfoModal data={data} />
        </div>

        {/* Event Guide Items */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
          {/* Language */}
          <div className="flex items-center gap-2">
            <div className="p-3 bg-[#F3F3F5] rounded-lg">
              <IoLanguageOutline color="#98989F" size={22} />
            </div>
            <div className="flex flex-col">
              <p className="text-[#9EA2AC] text-sm">Language</p>
              <p className="text-[#242E44] text-base font-medium">
                {data.languages.join(", ")}
              </p>
            </div>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-2">
            <div className="p-3 bg-[#F3F3F5] rounded-lg">
              <LuTimer color="#98989F" size={22} />
            </div>
            <div className="flex flex-col">
              <p className="text-[#9EA2AC] text-sm">Duration</p>
              <p className="text-[#242E44] text-base font-medium">
                {(() => {
                  const [startHours, startMinutes] = data.eventTime.startTime.split(':').map(Number);
                  const [endHours, endMinutes] = data.eventTime.endTime.split(':').map(Number);
                  
                  const startTotalMinutes = startHours * 60 + startMinutes;
                  const endTotalMinutes = endHours * 60 + endMinutes;
                  const diffInMinutes = endTotalMinutes - startTotalMinutes;
                  const hours = diffInMinutes / 60;
                  
                  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
                })()}
              </p>
            </div>
          </div>

          {/* Best Suited For Ages */}
          <div className="flex items-center gap-2">
            <div className="p-3 bg-[#F3F3F5] rounded-lg">
              <BsInfoCircle color="#98989F" size={20} />
            </div>
            <div className="flex flex-col">
              <p className="text-[#9EA2AC] text-sm">Best Suited For Ages</p>
              <p className="text-[#242E44] text-base font-medium">
                {data.rules[2]?.value}
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

export default EventGuide;
