import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStarHalf,
  faStar,
  faUser,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

import { faHeart as farHeart } from "@fortawesome/free-regular-svg-icons";

function CareerHeader() {
  return (
    <div className="career-header flex flex-col md:flex-row justify-between items-center gap-4">
      <div>
        <h3 className="text-md md:text-xl font-semibold">
          Product Designer / UI Designer
        </h3>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-2">
          <p className="text-sm text-gray-500">
            <FontAwesomeIcon icon={faUser} className="mr-2" />8 Vacancy
          </p>
          <div className="flex items-center">
            <p className="bg-yellow-400 text-sm text-white px-3 py-1 rounded">
              4.8
            </p>
            <div className="star-container ml-2 flex gap-2 text-sm text-yellow-400">
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStarHalf} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <FontAwesomeIcon
          icon={farHeart}
          className="text-gray-400 p-2 border border-[#eff0f2] rounded cursor-pointer hover:text-white hover:border-red-500 hover:bg-red-500"
        />
        <FontAwesomeIcon
          icon={faGear}
          className="text-gray-400 p-2 border border-[#eff0f2] rounded cursor-pointer hover:text-white hover:border-red-500 hover:bg-red-500"
        />
      </div>
    </div>
  );
}

export default CareerHeader;
