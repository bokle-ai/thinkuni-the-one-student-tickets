import PropTypes from "prop-types";
import { useState } from "react";

function CareersDetails({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);

  const handleQualificationChange = (index, value) => {
    const updatedPoints = localData.qualificationPoints.map((point, i) =>
      i === index ? value : point
    );
    setLocalData({ ...localData, qualificationPoints: updatedPoints });
  };

  const addQualificationPoint = () => {
    setLocalData({
      ...localData,
      qualificationPoints: [...localData.qualificationPoints, ""],
    });
  };

  const handleResponsibilityChange = (index, value) => {
    const updatedResponsibilities = localData.jobResponsibilities.map(
      (point, i) => (i === index ? value : point)
    );
    setLocalData({
      ...localData,
      jobResponsibilities: updatedResponsibilities,
    });
  };

  const addResponsibility = () => {
    setLocalData({
      ...localData,
      jobResponsibilities: [...localData.jobResponsibilities, ""],
    });
  };

  const handleDescriptionChange = (e) => {
    setLocalData({ ...localData, jobDescription: e.target.value });
  };

  const handleSubmit = () => {
    setData({
      ...data,
      jobDescription: localData.jobDescription,
      jobResponsibilities: localData.jobResponsibilities,
      qualificationPoints: localData.qualificationPoints,
    });

    handleTabChange("overview"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="jobDescription" className="form-label">
          Job Description
        </label>
        <textarea
          name="jobDescription"
          id="jobDescription"
          className="form-control"
          rows={5}
          value={localData.jobDescription}
          onChange={handleDescriptionChange}
        ></textarea>
      </div>

      {/* Job Responsibilities */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="jobResponsibilities" className="form-label">
          Job Responsibilities
        </label>
        {localData.jobResponsibilities.map((point, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-lg">•</span>
            <input
              type="text"
              value={point}
              onChange={(e) =>
                handleResponsibilityChange(index, e.target.value)
              }
              className="form-control"
            />
          </div>
        ))}
        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={addResponsibility}
        >
          Add Bullet Point
        </button>
      </div>

      {/* Qualification Details */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="qualificationDetails" className="form-label">
          Qualification Details
        </label>
        {localData.qualificationPoints.map((point, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-lg">•</span>
            <input
              type="text"
              value={point}
              onChange={(e) => handleQualificationChange(index, e.target.value)}
              className="form-control"
            />
          </div>
        ))}
        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={addQualificationPoint}
        >
          Add Bullet Point
        </button>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

CareersDetails.propTypes = {
  data: PropTypes.shape({
    jobDescription: PropTypes.string,
    jobResponsibilities: PropTypes.arrayOf(PropTypes.string),
    qualificationPoints: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CareersDetails;
