function CareerInfo() {
  return (
    <div className="career-infos mt-8 flex flex-col lg:flex-row justify-between gap-4">
      <div className="career-info flex flex-col gap-2 p-4 border border-[#eff0f2] rounded-sm w-full">
        <p className="text-gray-400 text-sm">Experience</p>
        <p className="font-semibold text-gray-600">Minimum 1 Year</p>
      </div>
      <div className="career-info flex flex-col gap-2 p-4 border border-[#eff0f2] rounded-sm w-full">
        <p className="text-gray-400 text-sm">Employee Type</p>
        <p className="font-semibold text-gray-600">Full Time</p>
      </div>
      <div className="career-info flex flex-col gap-2 p-4 border border-[#eff0f2] rounded-sm w-full">
        <p className="text-gray-400 text-sm">Position</p>
        <p className="font-semibold text-gray-600">Senior</p>
      </div>
      <div className="career-info flex flex-col gap-2 p-4 border border-[#eff0f2] rounded-sm w-full">
        <p className="text-gray-400 text-sm">Offer Salary</p>
        <p className="font-semibold text-gray-600">₹2150/ Month</p>
      </div>
    </div>
  );
}

export default CareerInfo;
