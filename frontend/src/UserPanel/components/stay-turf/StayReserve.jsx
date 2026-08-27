function StayReserve() {
  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg mt-4 px-4 py-6 h-max-content">
      <h3 className="font-semibold text-xl">Reserve Now</h3>
      <p className="text-gray-600 my-3 text-lg font-semibold">₹99.99</p>
      <p className="text-gray-600 my-3 text-lg font-semibold">
        Applicable Offer 20%
      </p>
      <div className="enquiry-form p-3 bg-gray-100 rounded-lg my-3">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Select Date & Time
            </label>
            <input
              type="datetime-local"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Enter Number of Persons
            </label>
            <input
              type="number"
              min="1"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Enter number of persons"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 rounded primary-button !bg-[#FE7A00]"
          >
            Check Availability
          </button>
        </form>
      </div>
      <button className="w-full px-4 py-2 rounded primary-button my-3 !bg-[#FE7A00]" >
        Save to Wishlist
      </button>
    </div>
  );
}

export default StayReserve;
