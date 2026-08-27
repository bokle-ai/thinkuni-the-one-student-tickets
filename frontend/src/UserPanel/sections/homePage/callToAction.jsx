
export default function CallToAction() {
    return (
      <div className="md:custom-container mx-auto">
        <section className="relative py-10 px-4 sm:px-6 mx-4 sm:mx-6 my-10 rounded-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#fd9800] to-amber-600"></div>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url("/api/placeholder/1200/600")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>


          <div className="relative max-w-4xl mx-auto text-center text-white">
            <h2 className="text-2xl md:text-4xl font-bold mb-2">Ready to explore more?</h2>
            <p className="mb-6 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Join our vibrant community to unlock exclusive student deals and vendor offers tailored just for you.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <button onClick={() => window.location.href = "/sign-up"} className="bg-white text-[#fd9800] rounded-full px-6 py-2 font-semibold hover:bg-gray-100 transition shadow">
                Create Account
              </button>
              <button onClick={() => window.location.href = "/about-us"} className="border border-white text-white rounded-full px-6 py-2 font-semibold hover:bg-white hover:text-[#fd9800] transition">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <div className="flex items-center bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                <span className="text-xl mr-2">🛒</span> 50K+ Products
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                <span className="text-xl mr-2">👥</span> 10K+ Happy Users
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">
                <span className="text-xl mr-2">🏆</span> 4.9 Star Rating
              </div>
            </div>
          </div>
        </section>
      </div>
    
    );
    }