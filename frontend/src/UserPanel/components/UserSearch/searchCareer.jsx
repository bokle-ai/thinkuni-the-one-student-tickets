import React, { useState } from "react";
import Title from "../../shared/Title";
import CareersProductCard from "../../shared/CareersProductCard";
import {Link} from "react-router-dom";

const CareersLayout = () => {
  const query = new URLSearchParams(window.location.search).get("query");

  const [data, setData] = useState([
    {
      id: 1,
      title: "Magento Developer",
      company: "Jobcy Technology Pvt.Ltd",
      logo: "https://via.placeholder.com/50",
      salary: "$500/ Month",
      experience: "Min. 1 Year",
      role: "Developer",
      description: "Work in a product delivery team with UX and data engineers.",
      postedTime: "2 min ago",
      buttonText: "Apply Now",
    },
    {
      id: 2,
      title: "Marketing Director",
      company: "Jobcy Technology Pvt.Ltd",
      logo: "https://via.placeholder.com/50",
      salary: "$850/ Month",
      experience: "Min. 3 Year",
      role: "Director",
      description: "Lead the marketing department and strategize campaigns.",
      postedTime: "15 days ago",
      buttonText: "Apply Now",
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "Tech Infinity",
      logo: "https://via.placeholder.com/50",
      salary: "$700/ Month",
      experience: "1 - 2 Years",
      role: "Developer",
      description: "Build responsive UIs with React and Tailwind.",
      postedTime: "1 day ago",
      buttonText: "Apply Now",
    },
    {
      id: 4,
      title: "UI/UX Designer",
      company: "DesignHub",
      logo: "https://via.placeholder.com/50",
      salary: "$600/ Month",
      experience: "Min. 1 Year",
      role: "Designer",
      description: "Create user-centric designs and collaborate with developers.",
      postedTime: "5 hrs ago",
      buttonText: "Apply Now",
    },
    {
      id: 5,
      title: "Backend Engineer",
      company: "CodeForge",
      logo: "https://via.placeholder.com/50",
      salary: "$900/ Month",
      experience: "2+ Years",
      role: "Engineer",
      description: "Work with Node.js and databases to power apps.",
      postedTime: "3 days ago",
      buttonText: "Apply Now",
    },
    {
      id: 6,
      title: "HR Specialist",
      company: "PeopleFirst",
      logo: "https://via.placeholder.com/50",
      salary: "$450/ Month",
      experience: "Min. 1 Year",
      role: "Human Resource",
      description: "Handle recruitment and employee engagement.",
      postedTime: "1 week ago",
      buttonText: "Apply Now",
    },
    {
      id: 7,
      title: "DevOps Engineer",
      company: "CloudScape",
      logo: "https://via.placeholder.com/50",
      salary: "$1000/ Month",
      experience: "3+ Years",
      role: "Engineer",
      description: "Maintain CI/CD pipelines and monitor infrastructure.",
      postedTime: "6 hrs ago",
      buttonText: "Apply Now",
    },
    {
      id: 8,
      title: "Data Analyst",
      company: "InsightWorks",
      logo: "https://via.placeholder.com/50",
      salary: "$750/ Month",
      experience: "1 - 2 Years",
      role: "Analyst",
      description: "Analyze data trends and generate insights,Analyze data trends",
      postedTime: "2 days ago",
      buttonText: "Apply Now",
    },
  ]);

  return (
    <div className="container mx-auto md:px-4 py-6">
      <div className="mb-8 flex justify-between items-center">
        <Title fontSize="text-3xl text-center" text="Career" />
        <Link
          to={`/search/career?query=${query}`}
          className="bg-white text-[#FE7A00] px-4 py-2 rounded-md hover:bg-[#FE7A00] hover:text-white flex items-center gap-2"
        >
         View More
        </Link>
                
      </div>

      {
        data.length == 0 ? (
          <div className="w-full flex justify-center items-center">
          <h1 className="text-[#4f5d77] text-xl font-semibold">No results Found</h1>
        </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 w-full">
          {data.slice(0, 6).map((item) => (
            <CareersProductCard key={item.id} data={item} />
          ))}
          </div>
        )
      }

      <div className="mt-8 border-t border-gray-700 w-full" />
    </div>
  );
};

export default CareersLayout;
