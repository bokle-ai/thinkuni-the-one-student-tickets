import { useState } from "react";
import PropTypes from "prop-types";

function CounsellingGeneral({ data, setData, handleTabChange }) {
  const [formState, setFormState] = useState(data);

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleCounsellingTypeChange = (event) => {
    const { value } = event.target;
    setFormState((prevState) => ({
      ...prevState,
      counsellingType: value,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      counsellingTitle: formState.counsellingTitle,
      counsellingId: formState.counsellingId,
      counsellingTag: formState.counsellingTag,
      counsellingType: formState.counsellingType,
      courseAddress: formState.courseAddress,
      latitude: formState.latitude,
      longitude: formState.longitude,
      counsellingDescription: formState.counsellingDescription,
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
          id="counsellingTitle"
          placeholder="Title"
          className="form-control"
          value={formState.counsellingTitle}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="counsellingId"
          placeholder="ID"
          className="form-control"
          value={formState.counsellingId}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="counsellingTag"
          placeholder="Tag"
          className="form-control"
          value={formState.counsellingTag}
          onChange={handleInputChange}
        />
      </div>

      <div className="flex gap-12 mt-12">
        <label className="form-label">Counselling Type</label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="online"
              name="counsellingType"
              value="online"
              className="form-radio"
              checked={formState.counsellingType === "online"}
              onChange={handleCounsellingTypeChange}
            />
            <label htmlFor="online" className="form-label ml-2">
              Online
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="offline"
              name="counsellingType"
              value="offline"
              className="form-radio"
              checked={formState.counsellingType === "offline"}
              onChange={handleCounsellingTypeChange}
            />
            <label htmlFor="offline" className="form-label ml-2">
              Offline
            </label>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="courseAddress" className="form-label">
          Address
        </label>
        <textarea
          name="courseAddress"
          id="courseAddress"
          className="form-control"
          rows={5}
          value={formState.courseAddress}
          onChange={handleInputChange}
          disabled={formState.counsellingType !== "offline"}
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
            disabled={formState.counsellingType !== "offline"}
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
            disabled={formState.counsellingType !== "offline"}
          />
        </div>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="counsellingDescription" className="form-label">
          Counselling Description
        </label>
        <textarea
          name="counsellingDescription"
          id="counsellingDescription"
          className="form-control"
          rows={5}
          value={formState.counsellingDescription}
          onChange={handleInputChange}
        ></textarea>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="requirements" className="form-label">
          Requirements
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

CounsellingGeneral.propTypes = {
  data: PropTypes.shape({
    counsellingTitle: PropTypes.string,
    counsellingId: PropTypes.string,
    counsellingTag: PropTypes.string,
    counsellingType: PropTypes.string,
    courseAddress: PropTypes.string,
    latitude: PropTypes.string,
    longitude: PropTypes.string,
    counsellingDescription: PropTypes.string,
    requirements: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CounsellingGeneral;
