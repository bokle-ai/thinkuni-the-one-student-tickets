import { Link } from "react-router-dom";
import { ArrowRight} from "lucide-react";


export default function CategoryGrid({ categories }) {
    return (
        <section id="categories" className="px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-[anton] text-center mb-8 md:mb-12 uppercase relative mt-4 sm:mt-8 md:mt-12">
          Browse Categories
          <span className="block h-1 w-24 bg-[#Fd9800] mx-auto mt-2"></span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {categories.map((cat, i) => ( 
            <div key={i} className="group overflow-hidden rounded-xl transition-all duration-300 shadow hover:shadow-lg transform hover:-translate-y-1 h-full">
              <Link to={cat.route} className="block h-full">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 text-center h-full flex flex-col">
                  <div className="text-[#Fd9800] mb-4 mx-auto w-16 h-16 flex items-center justify-center bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="font-semibold mb-1 text-lg">{cat.name}</h3>
                  <p className="text-sm text-gray-600 flex-grow">{cat.description}</p>
                  <div className="mt-4 text-[#Fd9800] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Explore</span>
                    <ArrowRight size={16} className="ml-1" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    );
}