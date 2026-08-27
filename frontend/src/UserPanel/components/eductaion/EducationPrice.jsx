function EducationPrice() {
  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg mt-4 px-4 py-6 h-max-content">
      <h3 className="font-semibold text-xl">Course Price</h3>
      <p className="text-gray-600 my-3 text-lg font-semibold">₹99.99</p>
      <button className="w-full px-4 py-2 rounded primary-button my-3 !bg-[#FE7A00]">
        Add to Cart
      </button>
      <button className="w-full px-4 py-2 rounded !bg-[#FE7A00] primary-button my-3">
        Save to Wishlist
      </button>
      <div className="about-instructor mt-5">
        <h3 className="font-semibold text-xl">About Instructor</h3>
        <div className="instructor-info flex items-center gap-4 mt-4">
          <div className="instructor-avatar w-16 h-16 rounded-full bg-gray-200"></div>
          <div className="instructor-details">
            <p className="text-lg font-semibold">John Doe</p>
            <p className="text-gray-600">Instructor</p>
          </div>
        </div>
        <div className="instructor-detail">
          <p className="text-gray-600 mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus
            natus voluptates iusto perferendis, delectus assumenda ut voluptas
            quas illum.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EducationPrice;
