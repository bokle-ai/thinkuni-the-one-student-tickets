import { Link } from "react-router-dom";
// import { FaClock, FaBookOpen, FaStar } from "react-icons/fa";
import { Star } from "lucide-react";
const FashionProductCard = ({key, data }) => {

  const user = "student";


  return (
    <>
      <Link to={`/fashion/${data.id}`} className="no-underline text-inherit">
        <div key={key} className="px-3 pb-4 focus:outline-none">
          <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer border border-gray-100 h-full flex flex-col">
            {/* Adjusted image container for better clothing display - taller aspect ratio */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={data.imageUrl} 
                alt={data.name} 
                className="w-full h-full object-cover object-center" 
              />
              {/* Badge for special offers or new arrivals */}
              {data.edition && (
                <div className="absolute top-0 right-0 bg-brand text-white text-xs font-bold px-2 py-1 m-2 rounded">
                  {data.edition}
                </div>
              )}
            </div>
            
            <div className="p-4 flex-grow flex flex-col">
              {/* Brand name added here */}
              <div className="text-xs text-center font-medium text-gray-500 uppercase tracking-wider mb-1">
                {data.brand}
              </div>
              
              {/* Product name */}
              <h3 className="font-medium text-gray-900 line-clamp-1 mb-1">{data.name}</h3>
              
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-gray-900">${data.price}</div>
                <div className="flex items-center text-amber-400">
                  <Star size={14} className="fill-current" />
                  <span className="text-xs ml-1 font-medium">{data.rating}</span>
                </div>
              </div>
              
              {/* Color options with visual indicator - with fallback for many colors */}
              <div className="flex items-center justify-between gap-1 mb-3">
                <div className="flex items-center gap-1">
                  {data.colors.slice(0, 2).map((color, index) => (
                    <span 
                      key={index} 
                      className={`w-5 h-5 rounded-full border inline-block ${data.highlightedSize === data.sizes[index] ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`} 
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  
                  {/* Show additional colors indicator if there are more than 3 colors */}
                  {data.colors.length > 2 && (
                    <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center text-xs font-medium text-gray-600">
                      +{data.colors.length - 2}
                    </div>
                  )}
                  
                  <span className="text-xs text-gray-500 ml-1">
                    {data.colors.length} {data.colors.length === 1 ? 'color' : 'colors'}
                  </span>
                </div>

                {/* Size availability indicator */}
                <span className="text-xs text-gray-500">
                  {data.sizes.length} {data.sizes.length === 1 ? 'size' : 'sizes'}
                </span>
              </div>
 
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

export default FashionProductCard;
