import React from 'react';
import { User, ShoppingBag, GraduationCap, MapPin, Phone, Mail, Briefcase, Star,  TrendingUp, Award, Heart} from 'lucide-react';
import Header from '../shared/Header';
import Footer from '../shared/Footer';

const AboutUsPage = () => {
  return (
    <>
      <Header />
      <div className="custom-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-4 mb-10">
        {/* Hero Section */}
        <div className="rounded-lg shadow-xl p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 border border-orange-600">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4 text-center text-[#ffa700] ">THINKUNI</h1>
          <p className="text-lg sm:text-xl text-center text-black">
            Your one-stop solution for quality products and professional services
          </p>
        </div>

        
        {/* Our Story - Timeline Design */}
        <div className="mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">Our Story</h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Timeline Line - Hidden on Mobile */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-orange-200"></div>
            
            {/* Timeline Item 1 */}
            <div className="mb-8 md:mb-0">
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                  <h3 className="text-xl font-semibold text-[#ffa700] mb-2 md:text-right text-center">The Beginning</h3>
                  <p className="text-base sm:text-lg mb-4 ">
                    Founded in 2021, Omni Market was born from a simple idea: why should customers have to visit multiple platforms to find products and services they need?
                  </p>
                </div>
                
                <div className="mb-4 md:mb-0 order-1 md:order-2 flex items-center justify-center">
                  <div className="bg-orange-100 p-3 rounded-full shadow-md z-10">
                    <ShoppingBag size={40} className="text-[#ffa700]" />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 md:pl-12 hidden md:block order-3"></div>
              </div>
            </div>
            
            {/* Timeline Item 2 */}
            <div className="mb-8 md:mb-0">
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 hidden md:block order-1"></div>
                
                <div className="mb-4 md:mb-0 order-2 flex items-center justify-center">
                  <div className="bg-orange-100 p-3 rounded-full shadow-md z-10">
                    <Briefcase size={40} className="text-[#ffa700]" />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 md:pl-12 md:text-left order-3">
                  <h3 className="text-xl font-semibold text-[#ffa700] mb-2 text-center md:text-left">Our Mission</h3>
                  <p className="text-base sm:text-lg mb-4">
                    Our founders, experienced in both retail and service industries, created a unified platform where customers can find everything they need in one place—from electronics and fashion to home services and professional consultations.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Timeline Item 3 */}
            <div>
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                  <h3 className="text-xl font-semibold text-[#ffa700] mb-2 text-center md:text-right">Today and Beyond</h3>
                  <p className="text-base sm:text-lg">
                    Today, we serve thousands of customers nationwide, providing seamless experiences that save time, money, and effort. We continue to expand our offerings while maintaining our commitment to quality and service excellence.
                  </p>
                </div>
                
                <div className="mb-4 md:mb-0 order-1 md:order-2 flex items-center justify-center">
                  <div className="bg-orange-100 p-3 rounded-full shadow-md z-10">
                    <Award size={40} className="text-[#ffa700]" />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 md:pl-12 hidden md:block order-3"></div>
              </div>
            </div>
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="mb-10 sm:mb-16 bg-gray-50 p-4 sm:p-6 md:p-8 rounded-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">What Sets Us Apart</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-3 sm:mb-4">
                <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-orange-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Integrated Solutions</h3>
              <p className="text-sm sm:text-base">Products and services together in one seamless platform, saving you time and effort.</p>
            </div>
            
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-3 sm:mb-4">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#ffa700]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Quality Assurance</h3>
              <p className="text-sm sm:text-base">Rigorous vetting process for all products and service providers to ensure exceptional quality.</p>
            </div>
            
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-3 sm:mb-4">
                <User className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#FE7A00]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Dedicated Support</h3>
              <p className="text-sm sm:text-base">Our customer service team is available 7 days a week to assist with any questions or concerns.</p>
            </div>
            
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-3 sm:mb-4">
                <Briefcase className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#FE7A00]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Competitive Pricing</h3>
              <p className="text-sm sm:text-base">We leverage our industry relationships to offer the best prices without compromising quality.</p>
            </div>
          </div>
        </div>

      {/* How it Works - Enhanced */}
      <section id="how-it-works" className="mb-10 sm:mb-16 bg-gray-50 p-4 sm:p-6 md:p-8">
        <h2 className="text-3xl md:text-4xl font-[anton] text-center mb-8 md:mb-12 uppercase relative">
          How It Works
          <span className="block h-1 w-24 bg-[#Fd9800] mx-auto mt-2"></span>
        </h2>
        <div className="relative max-w-4xl mx-auto">
          {/* Connection Line */}
          <div className="absolute top-16 left-0 right-0 h-1 bg-gray-200 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <div className="text-2xl">👋</div>, title: 'Sign Up', desc: 'Create your account in seconds' },
              { icon: <div className="text-2xl">🔍</div>, title: 'Choose Category', desc: 'Browse what interests you most' },
              { icon: <div className="text-2xl">🛒</div>, title: 'Shop & Compare', desc: 'Find the best deals & offers' },
              { icon: <div className="text-2xl">🎉</div>, title: 'Enjoy Benefits', desc: 'Special discounts & rewards' }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="w-16 h-16 mx-auto rounded-full bg-indigo-100 text-[#Fd9800] flex items-center justify-center font-bold mb-4 shadow-md relative z-10">
                  {step.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Student Benefits */}
        <div className="mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">Student Benefits Program</h2>
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
            <div className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0">
              <div className="bg-purple-100 p-4 sm:p-6 md:p-8 rounded-lg shadow-lg">
                <GraduationCap className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 text-[#FE7A00]" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <p className="text-base sm:text-lg mb-4">
                We understand the unique needs and budget constraints of students. That's why we've created a dedicated Student Benefits Program that offers:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start">
                  <span className="mr-2 mt-1 text-green-500">✓</span>
                  <span className="text-sm sm:text-base">Exclusive discounts across all product categories</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1 text-green-500">✓</span>
                  <span className="text-sm sm:text-base">Special rates on professional services</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1 text-green-500">✓</span>
                  <span className="text-sm sm:text-base">Free shipping on orders over $25</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-1 text-green-500">✓</span>
                  <span className="text-sm sm:text-base">Early access to sales and limited-time offers</span>
                </li>
              </ul>
              <p className="text-base sm:text-lg font-medium">
                Simply verify your student status with your educational email address to unlock these benefits!
              </p>
            </div>
          </div>
        </div>

      {/* Why Choose Us - Enhanced */}
      <section id="why-choose-us" className="mb-10 sm:mb-16 bg-gray-50 p-4 sm:p-6 md:p-8">
        <h2 className="text-3xl md:text-4xl font-[anton] text-center mb-8 md:mb-12 uppercase relative">
          Why Choose Us
          <span className="block h-1 w-24 bg-[#Fd9800] mx-auto mt-2"></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: <Award size={32} />, title: 'Curated Quality', desc: 'Hand-picked offers across all categories.', color: 'from-blue-500 to-indigo-600' },
            { icon: <TrendingUp size={32} />, title: 'One-Stop Access', desc: 'No need to jump between apps.', color: 'from-green-500 to-teal-600' },
            { icon: <Star size={32} />, title: 'Verified Vendors', desc: 'Only quality listings make it here.', color: 'from-amber-500 to-orange-600' },
            { icon: <Heart size={32} />, title: 'Student Specials', desc: 'Get exclusive perks & discounts.', color: 'from-pink-500 to-rose-600' },
          ].map((item, idx) => (
            <div key={idx} className="overflow-hidden rounded-xl shadow hover:shadow-lg transition group cursor-pointer">
              <div className={`p-6 text-white bg-gradient-to-r ${item.color}`}>
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-white/90">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

        {/* Contact Section */}
        <div className="bg-gray-50 p-4 sm:p-6 md:p-8 rounded-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">Get In Touch</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="p-3 sm:p-4">
              <div className="flex justify-center mb-3 sm:mb-4">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#FE7A00]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Our Location</h3>
              <p className="text-sm sm:text-base">123 Commerce Street, Suite 500</p>
              <p className="text-sm sm:text-base">San Francisco, CA 94103</p>
            </div>
            
            <div className="p-3 sm:p-4">
              <div className="flex justify-center mb-3 sm:mb-4">
                <Phone className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#FE7A00]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Call Us</h3>
              <p className="text-sm sm:text-base">(555) 123-4567</p>
              <p className="text-sm sm:text-base">Mon-Fri: 8am-8pm</p>
            </div>
            
            <div className="p-3 sm:p-4 sm:col-span-2 md:col-span-1">
              <div className="flex justify-center mb-3 sm:mb-4">
                <Mail className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#FE7A00]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Email Us</h3>
              <p className="text-sm sm:text-base">support@omnimarket.com</p>
              <p className="text-sm sm:text-base">We respond within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutUsPage;