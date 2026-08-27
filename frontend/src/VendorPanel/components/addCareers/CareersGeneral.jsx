import PropTypes from "prop-types";
import { useState } from "react";

function CareersGeneral({ data, setData, handleTabChange }) {
  const [tempData, setTempData] = useState(data);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setTempData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      careerType: tempData.careerType,
      jobTitle: tempData.jobTitle,
      jobId: tempData.jobId,
      jobTag: tempData.jobTag,
      workType: tempData.workType,
      location: tempData.location,
      vacancy: tempData.vacancy,
      salary: tempData.salary,
      trainingCost: tempData.trainingCost,
    });

    handleTabChange("details"); // Change to the next tab
  };

  return (
    <div id="general-careers" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="flex gap-12 mt-4">
        <label className="form-label">Select</label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="careerType"
              name="careerType"
              className="form-radio"
              value="Internship"
              onChange={handleInputChange}
              checked={tempData.careerType === "Internship"}
            />
            <label htmlFor="careerType" className="form-label ml-2">
              Internship
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="careerType"
              name="careerType"
              className="form-radio"
              value="Implant Training"
              onChange={handleInputChange}
              checked={tempData.careerType === "Implant Training"}
            />
            <label htmlFor="careerType" className="form-label ml-2">
              Implant Training
            </label>
          </div>
        </div>
      </div>
      <button className="primary-button w-1/4 mx-auto">Proceed</button>

      <div className="form-group mt-12">
        <input
          type="text"
          id="jobTitle"
          placeholder="Job Title"
          className="form-control"
          value={tempData.jobTitle}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="jobId"
          placeholder="Job ID"
          className="form-control"
          value={tempData.jobId}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <select
          id="jobTag"
          className="form-select"
          value={tempData.jobTag}
          onChange={handleInputChange}
        >
          <option value="">Job Tag</option>
          <option value="Free Lance">Free Lance</option>
          <option value="Part Time">Part Time</option>
          <option value="Urgent">Urgent</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <div className="flex gap-12 mt-4">
        <label className="form-label">Select</label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="workType"
              name="workType"
              className="form-radio"
              value="Remote"
              checked={tempData.workType === "Remote"}
              onChange={handleInputChange}
            />
            <label htmlFor="workType" className="form-label ml-2">
              Remote
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="workType"
              name="workType"
              className="form-radio"
              value="In Office"
              checked={tempData.workType === "In Office"}
              onChange={handleInputChange}
            />
            <label htmlFor="workType" className="form-label ml-2">
              In Office
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="workType"
              name="workType"
              className="form-radio"
              value="Hybrid"
              checked={tempData.workType === "Hybrid"}
              onChange={handleInputChange}
            />
            <label htmlFor="workType" className="form-label ml-2">
              Hybrid
            </label>
          </div>
        </div>
      </div>

      <div className="form-group mt-12">
        <input
          type="text"
          id="location"
          placeholder="Location"
          className="form-control"
          value={tempData.location}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="vacancy"
          placeholder="Vacancy"
          className="form-control"
          value={tempData.vacancy}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="salary"
          placeholder="Salary"
          className="form-control"
          value={tempData.salary}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="trainingCost"
          placeholder="Training Cost"
          className="form-control"
          value={tempData.trainingCost}
          onChange={handleInputChange}
        />
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

CareersGeneral.propTypes = {
  data: PropTypes.shape({
    careerType: PropTypes.string,
    jobTitle: PropTypes.string,
    jobId: PropTypes.string,
    jobTag: PropTypes.string,
    workType: PropTypes.string,
    location: PropTypes.string,
    vacancy: PropTypes.string,
    salary: PropTypes.string,
    trainingCost: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CareersGeneral;
