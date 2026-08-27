import React, { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoLanguageOutline } from "react-icons/io5";
import { LuTimer } from "react-icons/lu";
import { BsInfoCircle } from "react-icons/bs";
import { TbMoodKid } from "react-icons/tb";
import { MdOutlinePets } from "react-icons/md";
import { BsTicketPerforated } from "react-icons/bs";
import { MdEventSeat } from "react-icons/md";

const InfoModal = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <a
        onClick={toggleModal}
        className="text-[#242E44] font-semibold cursor-pointer flex items-center gap-1"
      >
        <span>See All</span>
        <IoIosArrowForward />
      </a>

      {/* Main modal */}
      {isOpen && (
        <div
          tabIndex="-1"
          aria-hidden="true"
          className="fixed inset-0 z-50 flex justify-center items-center bg-gray-800 bg-opacity-50"
        >
          <div className="relative p-4 w-full max-w-md max-h-full bg-white rounded-lg shadow">
            <div className="relative">
              {/* Modal header */}
              <div className="flex items-center justify-between p-4 border-b rounded-t">
                <h3 className="text-lg font-semibold text-gray-900">
                  Event Guide
                </h3>
                <button
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm h-8 w-8 inline-flex justify-center items-center"
                  onClick={toggleModal}
                >
                  <svg
                    className="w-3 h-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>

              {/* Modal body */}
              <div className="p-4">
                <ul className="space-y-4">
                  {/* Language */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <IoLanguageOutline color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Language</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.languages.join(", ")}
                      </p>
                    </div>
                  </li>

                  {/* Duration */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <LuTimer color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Duration</p>
                      <p className="text-base font-medium text-[#242E44]">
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
                  </li>

                  {/* Best Suited For Ages */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <BsInfoCircle color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Best Suited For Ages</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.rules[2].value}
                      </p>
                    </div>
                  </li>

                  {/* Tickets Needed For */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <BsTicketPerforated color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Tickets Needed For</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.rules[3].value}
                      </p>
                    </div>
                  </li>

                  {/* Seating Arrangement */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <MdEventSeat color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Seating Arrangement</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.rules[4].value}
                      </p>
                    </div>
                  </li>

                  {/* Kid Friendly */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <TbMoodKid color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Kid Friendly ?</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.rules[0].value}
                      </p>
                    </div>
                  </li>

                  {/* Pet Friendly */}
                  <li className="flex items-center gap-3">
                    <div className="p-2 bg-[#F3F3F5] rounded-lg">
                      <MdOutlinePets color="#98989F" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-[#9EA2AC]">Pet Friendly ?</p>
                      <p className="text-base font-medium text-[#242E44]">
                        {data.rules[1].value}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default InfoModal;
