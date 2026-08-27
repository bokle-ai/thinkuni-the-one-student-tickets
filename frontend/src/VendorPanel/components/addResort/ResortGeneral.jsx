import { useState } from "react";
import PropTypes from "prop-types";

function ResortGeneral({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setLocalData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      stayName: localData.stayName,
      stayMobile: localData.stayMobile,
      addressLine1: localData.addressLine1,
      addressLine2: localData.addressLine2,
      area: localData.area,
      city: localData.city,
      pincode: localData.pincode,
      description: localData.description,
    });

    handleTabChange("description"); // Change to the next tab
  };

  return (
    <div id="general-stayspg" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="form-group mt-12">
        <input
          type="text"
          id="stayName"
          placeholder="Name"
          className="form-control"
          value={localData.stayName}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="stayMobile"
          placeholder="Mobile Number"
          className="form-control"
          value={localData.stayMobile}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          id="addressLine1"
          placeholder="Address Line 1"
          className="form-control"
          value={localData.addressLine1}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine2"
          placeholder="Address Line 2"
          className="form-control"
          value={localData.addressLine2}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="area"
          placeholder="Area"
          className="form-control"
          value={localData.area}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="city"
          placeholder="City"
          className="form-control"
          value={localData.city}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="pincode"
          placeholder="Pincode"
          className="form-control"
          value={localData.pincode}
          onChange={handleChange}
        />
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="description" className="form-label">
          Accommodation Description
        </label>
        <textarea
          name="description"
          id="description"
          className="form-control"
          rows={5}
          value={localData.description}
          onChange={handleChange}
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

ResortGeneral.propTypes = {
  data: PropTypes.shape({
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ResortGeneral;
