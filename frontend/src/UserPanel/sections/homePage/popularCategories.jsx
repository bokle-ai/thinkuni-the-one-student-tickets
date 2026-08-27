import { Link } from "react-router-dom";

export default function PopularCategories() {
    return (
        <section className="py-12 md:py-16 bg-gray-50 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-wxl md:text-3xl font-[anton] text-center mb-8 uppercase relative">
            Popular Categories
            <span className="block h-1 w-24 bg-[#Fd9800] mx-auto mt-2"></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Fashion', image: "https://placehold.co/600x400?font=roboto", count: '2,500+ Items', route : '/fashion' },
              { title: 'Entertainment', image: "https://placehold.co/600x400?font=roboto", count: '1,800+ Items', route : '/entertainment' },
              { title: 'Education', image: "https://placehold.co/600x400?font=roboto", count: '1,200+ Items' , route : '/education' },
            ].map((category, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white text-2xl font-bold mb-2">{category.title}</h3>
                  <p className="text-white/80 mb-4">{category.count}</p>
                  <button onClick={() => window.location.href = category.route} className="bg-white text-gray-800 py-2 rounded-lg font-medium opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Explore Category
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}