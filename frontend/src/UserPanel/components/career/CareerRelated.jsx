import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faWallet,
  faTag,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

import { faHeart as farHeart } from "@fortawesome/free-regular-svg-icons";

function CareerRelated() {
  return (
    <div className="related-jobs-container mt-12 w-full lg:w-[70%]">
      <h3 className="font-semibold text-gray-600 text-2xl">Related Jobs</h3>
      <div className="related-jobs mt-6 flex flex-col gap-4">
        <div className="related-job bg-white rounded border border-[#eff0f2] hover:-translate-y-1 hover:border-purple-500 transition-all w-full mx-auto">
          <div className="related-job-header flex flex-col md:flex-row items-start justify-between gap-4 p-6">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <img
                src="https://placehold.co/40x40"
                alt="Company Logo"
                className="rounded"
              />
              <div>
                <h4 className="font-semibold text-gray-600 text-lg cursor-pointer">
                  HTML Developer
                  <span className="text-gray-500 font-normal text-sm">
                    {" "}
                    (0-2 Yrs Exp)
                  </span>
                </h4>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <p className="text-gray-500 text-sm">
                    Joby Technology Pvt Ltd
                  </p>
                  <p className="text-gray-500 text-sm flex items-center">
                    <FontAwesomeIcon icon={faLocationDot} className="mr-2" />{" "}
                    Chennai
                  </p>
                  <p className="text-gray-500 text-sm flex items-center">
                    <FontAwesomeIcon icon={faWallet} className="mr-2" /> ₹25k to
                    ₹30k / Month
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <p className="text-green-700 font-semibold bg-green-200 py-1 px-2 rounded text-xs">
                    Full-Time
                  </p>
                  <p className="text-yellow-700 font-semibold bg-yellow-200 py-1 px-2 rounded text-xs">
                    Urgent
                  </p>
                  <p className="text-blue-700 font-semibold bg-blue-200 py-1 px-2 rounded text-xs">
                    Private
                  </p>
                </div>
              </div>
            </div>
            <FontAwesomeIcon
              icon={farHeart}
              className="text-gray-400 p-2 border border-[#eff0f2] rounded cursor-pointer hover:text-white hover:border-red-500 hover:bg-red-500"
            />
          </div>
          <div className="related-job-footer mt-6 flex flex-col sm:flex-row justify-between items-center bg-gray-100 p-4 rounded-b text-center sm:text-left">
            <p className="text-gray-600">
              <FontAwesomeIcon icon={faTag} className="mr-2" />
              Keywords:{" "}
              <span className="text-gray-500 text-sm ml-2">
                HTML, CSS, Bootstrap
              </span>
            </p>
            <p className="text-gray-600 cursor-pointer hover:text-purple-500 mt-2 sm:mt-0">
              Apply Now <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </p>
          </div>
        </div>
      </div>
      <p className="text-gray-600 text-center mt-6 cursor-pointer hover:text-purple-700">
        View More
        <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
      </p>
    </div>
  );
}

export default CareerRelated;
