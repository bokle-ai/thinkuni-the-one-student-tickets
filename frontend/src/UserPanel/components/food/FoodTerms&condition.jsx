import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Title from "../../shared/Title";
const TermsAndConditions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="container my-12 mx-auto ">
      <div className="w-full max-w-[43rem] ">
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div
            className="flex justify-between items-center p-2 cursor-pointer bg-white"
            onClick={toggleAccordion}
          >
            <Title fontSize="text-lg " text="Terms and Conditions" />
            {isOpen ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </div>

          {isOpen && (
            <div className="p-4 bg-white border-t transition-all duration-400 border-gray-200">
              <ul className="space-y-3 text-gray-700 ">
                <li>• Please carry a valid ID proof along with you.</li>
                <li>
                  • No refunds on purchased ticket are possible, even in case of
                  any rescheduling.
                </li>
                <li>
                  • Security procedures, including frisking remain the right of
                  the management.
                </li>
                <li>
                  • No dangerous or potentially hazardous objects including but
                  not limited to weapons, knives, guns, fireworks, helmets,
                  lazer devices, bottles, musical instruments will be allowed in
                  the venue and may be ejected with or without the owner from
                  the venue
                </li>
                <li>
                  • The sponsors/performers/organizers are not responsible for
                  any injury or damage occurring due to the event. Any claims
                  regarding the same would be settled in courts in Mumbai.
                </li>
                <li>
                  • People in an inebriated state may not be allowed entry.
                </li>
                <li>
                  • Organizers hold the right to deny late entry to the event.
                </li>
                <li>• Venue rules apply.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
