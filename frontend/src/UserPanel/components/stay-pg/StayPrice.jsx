function StayPrice() {
  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg mt-4 px-4 py-6 h-max-content">
      <h3 className="font-semibold text-xl">Price</h3>
      <p className="text-gray-600 my-3 text-lg font-semibold">₹99.99</p>
      <div className="enquiry-form p-3 bg-gray-100 rounded-lg my-3">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Enter your email"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 rounded primary-button !bg-[#FE7A00] "
          >
            Submit
          </button>
        </form>
      </div>
      <button className="w-full px-4 py-2 rounded primary-button my-3 !bg-[#FE7A00]">
        Save to Wishlist
      </button>
    </div>
  );
}

export default StayPrice;
