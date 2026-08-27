import PropTypes from "prop-types";
import { useState } from "react";

function ToursGeneral({ data, setData, handleTabChange }) {
  const [formData, setFormData] = useState(data);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      stayName: formData.stayName,
      stayMobile: formData.stayMobile,
      addressLine1: formData.addressLine1,
      addressLine2: formData.addressLine2,
      area: formData.area,
      city: formData.city,
      pincode: formData.pincode,
      shortDescription: formData.shortDescription,
    });

    handleTabChange("price"); // Change to the next tab
  };

  return (
    <div id="general-stayspg" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="form-group mt-12">
        <input
          type="text"
          id="stayName"
          placeholder="Name"
          className="form-control"
          value={formData.stayName}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="stayMobile"
          placeholder="Mobile Number"
          className="form-control"
          value={formData.stayMobile}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine1"
          placeholder="Address Line 1"
          className="form-control"
          value={formData.addressLine1}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine2"
          placeholder="Address Line 2"
          className="form-control"
          value={formData.addressLine2}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="area"
          placeholder="Area"
          className="form-control"
          value={formData.area}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="city"
          placeholder="City"
          className="form-control"
          value={formData.city}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="pincode"
          placeholder="Pincode"
          className="form-control"
          value={formData.pincode}
          onChange={handleChange}
        />
      </div>
      <div className="w-full flex flex-col gap-4">
        <label htmlFor="shortDescription" className="form-label">
          Short Description
        </label>
        <textarea
          name="shortDescription"
          id="shortDescription"
          className="form-control"
          rows={5}
          value={formData.shortDescription}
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

ToursGeneral.propTypes = {
  data: PropTypes.shape({
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    shortDescription: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ToursGeneral;
