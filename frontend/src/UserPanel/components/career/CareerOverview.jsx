import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faUser,
  faLocation,
  faIndianRupeeSign,
  faGraduationCap,
  faBuilding,
  faClock,
  faArrowRight,
  faBookmark,
} from "@fortawesome/free-solid-svg-icons";

function CareerOverview() {
  return (
    <div className="career-overview p-6  bg-white rounded border border-[#eff0f2]">
      <h4 className="font-semibold text-gray-600 text-xl">Job Overview</h4>
      <div className="overview-points mt-6">
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faUser}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Job Title</p>
            <p className="text-gray-500">Product Designer</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faStar}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Experience</p>
            <p className="text-gray-500">0-3 Years</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faLocation}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Location</p>
            <p className="text-gray-500">Chennai</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faIndianRupeeSign}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Offered Salary</p>
            <p className="text-gray-500">₹30k to ₹40k</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faGraduationCap}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Qualification</p>
            <p className="text-gray-500">Bachelor&apos;s Degree</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faBuilding}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Industry</p>
            <p className="text-gray-500">Private</p>
          </div>
        </div>
        <div className="overview-point flex items-center gap-4 mt-4">
          <FontAwesomeIcon
            icon={faClock}
            className="text-purple-500 bg-purple-300 p-4 rounded-full w-4 h-4"
          />
          <div className="overview-point-info flex flex-col gap-1">
            <p className="font-semibold text-gray-600">Date Posted</p>
            <p className="text-gray-500">Posted 2 Hrs Ago</p>
          </div>
        </div>
      </div>
      <button className="primary-button w-full mt-6 !bg-[#FE7A00]">
        Apply Now
        <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
      </button>
      <button className="text-white bg-secondaryButton w-full mt-3 py-2 rounded">
        <FontAwesomeIcon icon={faBookmark} className="mr-2" />
        Add Bookmark
      </button>
    </div>
  );
}

export default CareerOverview;
