import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Title from "../../shared/Title";
const TermsAndConditions = ({data}) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full py-4 lg:w-2/3">
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <div
          className="flex justify-between items-center p-2 cursor-pointer bg-white"
          onClick={toggleAccordion}
        >
          <Title fontSize="text-lg" text="Terms and Conditions" />
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          )}
        </div>

        {isOpen && (
          <div className="p-4 bg-white border-t transition-all duration-400 border-gray-200">
            <ul className="space-y-3 text-gray-700 ">
              {
                data.termsAndConditions.map((item, index) => (
                  <li className="list-disc list-inside" key={index}>{item}</li>
                ))
              }

            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default TermsAndConditions;
