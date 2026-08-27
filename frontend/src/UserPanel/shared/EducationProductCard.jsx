import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
const EducationProductCard = ({data,key}) => {
  const user = "student";
  return (
    <>
      <Link to={`/education/${data.id}`} className="no-underline text-inherit">
        <div key={key} className="px-3 pb-4 focus:outline-none">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-transform transform hover:scale-[1.02] overflow-hidden flex flex-col">
            <div className="relative h-40 w-full overflow-hidden">
              <img
                src={data.imageUrl}
                alt={data.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 text-xs text-orange-700 font-semibold rounded-full shadow-sm">
                {data.level}
              </span>
            </div>

            <div className="px-4 mt-4 flex justify-between items-center mb-2">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < Math.floor(data.rating) ? "text-yellow-500" : "text-gray-300"}
                  />
                ))}
                <span className="text-gray-600 text-sm ml-1">({data.rating})</span>
              </div>
              <span className="text-lg font-bold text-gray-900">${data.price}</span>
            </div>

            <h3 className="px-4 text-base font-semibold text-gray-800 truncate">{data.name}</h3>
            <p className="px-4 text-gray-600 text-sm mb-2 truncate">By {data.instructor}</p>

            <div className="p-4">
            <div className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
              <button >
                View Details
              </button>
            </div>
            </div>
          </div>
        </div>
      </Link>
    </>

  );
};

export default EducationProductCard;
