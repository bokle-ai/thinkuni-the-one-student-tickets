import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocation,
  faPhone,
  faEnvelope,
  faGlobe,
  faEye,
} from "@fortawesome/free-solid-svg-icons";

import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

function CompanyInfo() {
  return (
    <div className="company-info bg-white rounded border border-[#eff0f2] p-6 mt-6">
      <div className="company-info-header flex flex-col justify-center items-center gap-4">
        <FontAwesomeIcon icon={faLinkedin} className="text-6xl text-blue-500" />
        <div className="company-info-header-content text-center">
          <h4 className="font-semibold text-gray-600 text-lg">
            Jobcy Technology Pvt.Ltd
          </h4>
          <p className="text-gray-500 text-sm">Since July 2017</p>
        </div>
        <div className="company-info-points flex flex-col items-start gap-4 w-full">
          <div className="overview-point flex items-center gap-4 mt-2">
            <FontAwesomeIcon
              icon={faPhone}
              className="text-purple-500 w-4 h-4 p-4"
            />
            <div className="overview-point-info flex flex-col gap-1">
              <p className="font-semibold text-gray-600">Phone</p>
              <p className="text-gray-500">+91 12345 67890</p>
            </div>
          </div>
          <div className="overview-point flex items-center gap-4 mt-2">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="text-purple-500 w-4 h-4 p-4"
            />
            <div className="overview-point-info flex flex-col gap-1">
              <p className="font-semibold text-gray-600">Email</p>
              <p className="text-gray-500">think@uni.com</p>
            </div>
          </div>
          <div className="overview-point flex items-center gap-4 mt-2">
            <FontAwesomeIcon
              icon={faGlobe}
              className="text-purple-500 w-4 h-4 p-4"
            />
            <div className="overview-point-info flex flex-col gap-1">
              <p className="font-semibold text-gray-600">Website</p>
              <p className="text-gray-500">thinkuni.com</p>
            </div>
          </div>
          <div className="overview-point flex items-center gap-4 mt-2">
            <FontAwesomeIcon
              icon={faLocation}
              className="text-purple-500 w-4 h-4 p-4"
            />
            <div className="overview-point-info flex flex-col gap-1">
              <p className="font-semibold text-gray-600">Location</p>
              <p className="text-gray-500">Chennai</p>
            </div>
          </div>
        </div>
        <button className="text-white bg-purple-600 w-full mt-3 py-2 rounded">
          <FontAwesomeIcon icon={faEye} className="mr-2" />
          View Profile
        </button>
      </div>
    </div>
  );
}

export default CompanyInfo;
