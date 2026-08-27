import { useState } from "react";
import PropTypes from "prop-types";

function EducationGeneral({ data, setData, handleTabChange }) {
  const [formState, setFormState] = useState({
    courseTitle: data.courseTitle || "",
    courseId: data.courseId || "",
    courseTag: data.courseTag || "",
    courseType: data.courseType || "",
    educationAddress: data.educationAddress || "",
    latitude: data.latitude || "",
    longitude: data.longitude || "",
    intakesAvailable: data.intakesAvailable || "",
    courseDescription: data.courseDescription || "",
    requirements: data.requirements || "",
  });

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleCourseTypeChange = (event) => {
    const { value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      courseType: value,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      courseTitle: formState.courseTitle,
      courseId: formState.courseId,
      courseTag: formState.courseTag,
      courseType: formState.courseType,
      educationAddress: formState.educationAddress,
      latitude: formState.latitude,
      longitude: formState.longitude,
      intakesAvailable: formState.intakesAvailable,
      courseDescription: formState.courseDescription,
      requirements: formState.requirements,
    });

    handleTabChange("offer"); // Change to the next tab
  };

  return (
    <div
      id="general-education"
      className="w-full py-8 px-16 flex flex-col gap-6"
    >
      <div className="form-group mt-12">
        <input
          type="text"
          id="courseTitle"
          placeholder="Course Title"
          className="form-control"
          value={formState.courseTitle}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="courseId"
          placeholder="Course ID"
          className="form-control"
          value={formState.courseId}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="courseTag"
          placeholder="Course Tag"
          className="form-control"
          value={formState.courseTag}
          onChange={handleInputChange}
        />
      </div>

      <div className="flex gap-12 mt-12">
        <label className="form-label">Course Type</label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="online"
              name="courseType"
              value="online"
              className="form-radio"
              checked={formState.courseType === "online"}
              onChange={handleCourseTypeChange}
            />
            <label htmlFor="online" className="form-label ml-2">
              Online
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="offline"
              name="courseType"
              value="offline"
              className="form-radio"
              checked={formState.courseType === "offline"}
              onChange={handleCourseTypeChange}
            />
            <label htmlFor="offline" className="form-label ml-2">
              Offline
            </label>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12" id="courseLocation">
        <label htmlFor="courseLocation" className="form-label">
          Location
        </label>
      </div>
      <div className="w-full flex flex-col gap-4">
        <label htmlFor="educationAddress" className="form-label">
          Address
        </label>
        <textarea
          name="educationAddress"
          id="educationAddress"
          className="form-control"
          rows={5}
          value={formState.educationAddress}
          onChange={handleInputChange}
          disabled={formState.courseType !== "offline"}
        ></textarea>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <input
            type="text"
            id="latitude"
            placeholder="Latitude"
            className="form-control"
            value={formState.latitude}
            onChange={handleInputChange}
            disabled={formState.courseType !== "offline"}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            id="longitude"
            placeholder="Longitude"
            className="form-control"
            value={formState.longitude}
            onChange={handleInputChange}
            disabled={formState.courseType !== "offline"}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="intakesAvailable" className="form-label w-1/2">
          Intakes Available
        </label>
        <input
          type="number"
          id="intakesAvailable"
          placeholder="Intakes Available"
          className="form-control w-1/2"
          value={formState.intakesAvailable}
          onChange={handleInputChange}
        />
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="courseDescription" className="form-label">
          Course Description
        </label>
        <textarea
          name="courseDescription"
          id="courseDescription"
          className="form-control"
          rows={5}
          value={formState.courseDescription}
          onChange={handleInputChange}
        ></textarea>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="requirements" className="form-label">
          Course Requirements
        </label>
        <textarea
          name="requirements"
          id="requirements"
          className="form-control"
          rows={5}
          value={formState.requirements}
          onChange={handleInputChange}
        ></textarea>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

EducationGeneral.propTypes = {
  data: PropTypes.shape({
    courseTitle: PropTypes.string,
    courseId: PropTypes.string,
    courseTag: PropTypes.string,
    courseType: PropTypes.string,
    educationAddress: PropTypes.string,
    latitude: PropTypes.string,
    longitude: PropTypes.string,
    intakesAvailable: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    courseDescription: PropTypes.string,
    requirements: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default EducationGeneral;
