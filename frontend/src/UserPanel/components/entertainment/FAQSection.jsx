import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Title from "../../shared/Title";

const FAQSection = ({data}) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
    <div className="w-full lg:w-2/3 rounded-lg py-4">
      <Title fontSize="text-2xl mb-4" text="FAQs" />

      <div className="divide-y divide-gray-300 space-y-2 p-2">
        {data.faq.map((faq, index) => (
          <div key={index}>
            {/* Question Row */}
            <div
              className="flex justify-between items-center py-3 cursor-pointer"
              onClick={() => toggleItem(index)}
            >
              <h3 className="text-md font-medium text-heading/90">
                {faq.question}
              </h3>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </div>

            {/* Answer Section with Smooth Transition */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? "max-h-40 opacity-100 py-2"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
