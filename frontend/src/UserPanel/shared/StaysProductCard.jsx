import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";


const StaysProductCart = ({data,key}) => {
    const user = "student";

    return (
    <>
        <Link key={data.id} to={`/stays/${data.id}`} className="no-underline text-inherit">
        <div className="px-3 pb-4 focus:outline-none">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-transform transform hover:scale-[1.02] overflow-hidden flex flex-col h-full">
            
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
                    ₹{data.price}/month
                </div>
                )}
            </div>

            <div className="p-4 flex flex-col gap-2 flex-grow">
                <div className="flex justify-between items-center">
                <h3 className="text-base font-semibold text-gray-800 truncate">{data.name}</h3>
                <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    {data.type}
                </span>
                </div>

                <p className="text-xs text-gray-500 truncate">
                <span className="flex items-center gap-1">
                    <MapPin size={12} /> {data.location}
                </span>
                </p>
            
                <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                <span>{data.gender}</span>
                <span>{data.occupancy}</span>
                </div>

                <div className="mt-1">
                {data.offers ? (
                    <div className="text-xs bg-orange-100 text-orange-700 font-medium px-3 py-1 rounded-full w-fit truncate">
                    {data.offers}
                    </div>
                ) : (
                    <div className="text-xs bg-green-50 text-green-700 font-medium px-3 py-1 rounded-full w-fit flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified Property
                    </div>
                )}
                </div>

                <button className="mt-2 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
                View Details
                </button>
            </div>
            </div>
        </div>
        </Link>
    </>
    );
};

export default StaysProductCart;
