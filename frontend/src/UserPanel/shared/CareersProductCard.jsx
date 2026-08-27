import { Link } from "react-router-dom";

const CareersProductCard = ({data,key}) => {

  const user = "student";

  return (
    <>
    <Link to={`/careers/${data.id}`} className="no-underline text-inherit">
      <div key={key} className="px-3 pb-4 focus:outline-none">
        <div className="border border-gray-300 rounded-2xl p-4 shadow-lg transition-transform transform hover:scale-105 bg-white w-full ">
          <div className="flex justify-between items-center mb-4">
            <img src="https://placehold.co/400x400?font=roboto" alt={data.company} className="w-12 h-12 rounded-lg" />
          </div>

          <h3 className="text-lg font-semibold">{data.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{data.company}</p>

          {/* Salary, Experience & Role Tags */}
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="bg-green-100 text-green-700 px-3 py-1 text-sm rounded-lg">{data.salary}</span>
            <span className="bg-purple-100 text-purple-700 px-3 py-1 text-sm rounded-lg">{data.experience}</span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 text-sm rounded-lg">{data.role}</span>
          </div>

          {/* Job Description */}
          <p className="text-gray-600 text-xs mb-2">{data.description}</p>

          {/* Posted Time */}
          <p className="text-gray-500 text-xs mb-2">{data.postedTime}</p>

          {/* Apply Button */}
          <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
            {data.buttonText}
          </button>
        </div>
      </div>
    </Link>
    </>
  );
};

export default CareersProductCard;
