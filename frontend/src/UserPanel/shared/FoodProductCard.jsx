import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
const FoodProductCard = ({data, key}) => {

  const user = "student";

  return (
  <>
    <Link to={`/food/${data.id}`} className="no-underline text-inherit">
      <div key={key} className="px-3 pb-4 focus:outline-none">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-transform transform hover:scale-[1.02] overflow-hidden flex flex-col">
          
          {/* Image Section */}
          <div className="relative h-40 w-full overflow-hidden">
            <img
              src={data.imageUrl}
              alt={data.name}
              className="w-full h-full object-cover"
            />
            {data.rating && (
              <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 text-xs text-green-700 font-semibold rounded-full shadow-sm">
                ⭐ {data.rating}
              </div>
            )}
            {data.price && (
              <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 text-xs text-orange-700 font-semibold rounded-full shadow-sm">
                {data.price}
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="p-4 flex flex-col gap-2 flex-grow overflow-hidden">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-semibold text-gray-800 truncate">{data.name}</h3>
            </div>

            <p className="text-xs text-gray-500 truncate">{data.cuisine} • {data.location}</p>

            {data.offers && (
              <div className="text-xs bg-orange-100 text-orange-700 font-medium px-3 py-1 rounded-full w-fit truncate">
                {data.offers}
              </div>
            )}

            <button className="mt-3 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
                View Details
            </button>


          </div>
        </div>
      </div>
    </Link>
  </>

  );
};

export default FoodProductCard;
