import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Title from "../../shared/Title";

const CounsellingContent = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const courseContent = [
    {
      question: "What are the event timings?",
      answer:
        "The event starts at 6:00 PM and ends at 10:00 PM. Gates open at 5:00 PM. We recommend arriving early to avoid any last-minute rush.",
    },
    {
      question: "Is there a dress code?",
      answer:
        "There is no strict dress code, but we recommend smart casual attire. Please ensure your outfit is appropriate for a public event.",
    },
    {
      question: "Are cameras allowed?",
      answer:
        "Personal cameras and mobile phones are allowed. However, professional photography equipment requires prior permission from the organizers.",
    },
    {
      question: "What about parking?",
      answer:
        "Paid parking is available at the venue on a first-come, first-served basis. We recommend using public transport or ride-sharing services during peak hours.",
    },
    {
      question: "Is the event kid-friendly?",
      answer:
        "Yes, children of all ages are welcome. However, children under 12 must be accompanied by an adult. Regular ticket prices apply for children above 5 years.",
    },
  ];

  return (
    <div className="container mx-auto my-12 ">
      <div className="w-full rounded-lg  ">
        <Title fontSize="text-2xl mb-4" text="Course Content" />

        <div className="divide-y divide-gray-300 space-y-2 p-4">
          {courseContent.map((faq, index) => (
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
    </div>
  );
};

export default CounsellingContent;
