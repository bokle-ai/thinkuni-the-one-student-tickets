import { CiLocationOn, CiBookmark } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

const CounsellingDetailCard = () => {
  const educationDetails = [
    {
      id: 1,
      course_title: "Introduction to Computer Science",
      course_tag: "CS101",
      course_location: "Online",
      course_rating: "4.8",
    },
  ];

  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg px-4 py-6 h-max-content">
      {educationDetails.map((course) => (
        <article key={course.id} className="space-y-4">
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold font-primary text-gray-900">
              {course.course_title}
            </h1>
            <div className="text-lg space-y-3">
              <p className="text-gray-600 flex items-center gap-1">
                <CiBookmark aria-hidden="true" />
                {course.course_tag}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <CiLocationOn aria-hidden="true" />
                {course.course_location}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <FaStar className="text-yellow-500" aria-hidden="true" />
                {course.course_rating} / 5
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default CounsellingDetailCard;
