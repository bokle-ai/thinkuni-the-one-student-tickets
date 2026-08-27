import { CiLocationOn, CiBookmark } from "react-icons/ci";

const StayDetailCard = () => {
  const stayDetails = [
    {
      id: 1,
      stay_title: "Stay Title 1",
      stay_tag: "Stay Tag 1",
      stay_location: "Stay Location 1",
    },
  ];

  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg px-4 py-6 h-max-content">
      {stayDetails.map((stay) => (
        <article key={stay.id} className="space-y-4">
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold font-primary text-gray-900">
              {stay.stay_title}
            </h1>
            <div className="text-lg space-y-3">
              <p className="text-gray-600 flex items-center gap-1">
                <CiBookmark aria-hidden="true" />
                {stay.stay_tag}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <CiLocationOn aria-hidden="true" />
                {stay.stay_location}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default StayDetailCard;
