import React, { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import Title from "../../shared/Title";

const About = ({data}) => {
  const [showMore, setShowMore] = useState(false);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };


  const eventDetails = [{
    para: "",
  }];

  if (data.description) {
    const paragraphs = data.description.split(/\n\s*\n/);
    paragraphs.forEach((paragraph, index) => {
      eventDetails[index] = { para: paragraph };
    });
  }
  
  const disclaimer = 
    {
      title: "Disclaimer",
      para: "Please note that all registrations and tickets are exclusively available on THINKUNI. Beware of unauthorized parties claiming to issue tickets. Tickets purchased or secured from other sources will not be valid.",
    };

  return (
    <div className="w-full lg:w-2/3 py-4">

      <Title fontSize="text-2xl font-[anton] !m-0 !mb-4" text="About The Event" />

      {/* Display para1 always */}
      <p>{eventDetails[0].para}</p>

      {/* Show more functionality */}
      {showMore && (
        <>
          {
            eventDetails.slice(1).map((paragraph, index) => (
              <p key={index+1} className="mt-4  text-[#45474D] text-justify" >{paragraph.para}</p>
            ))
          }

          {/* Display disclaimer */}
          {
            data.isExclusivePartner && (
              <blockquote className="mt-4 p-3 border-l-4 font-medium ">
              <strong>{disclaimer.title}:</strong> {disclaimer.para}
              </blockquote>
            )
          }

        </>
      )}

      <div className="show-more mt-4">
        <button
          className="flex items-center text-blue-600 hover:text-blue-800"
          onClick={toggleShowMore}
        >
          {showMore ? (
            <>
              <IoIosArrowUp className="mr-2" />
              Show Less
            </>
          ) : (
            <>
              <IoIosArrowDown className="mr-2" />
              Show More
            </>
          )}
        </button>
      </div>
    </div>

  );
};

export default About;
