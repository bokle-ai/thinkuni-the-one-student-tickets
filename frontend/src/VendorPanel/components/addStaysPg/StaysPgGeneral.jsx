import { useState } from "react";
import PropTypes from "prop-types";

function StaysPgGeneral({ data, setData, handleTabChange }) {
  const [formState, setFormState] = useState(data);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleAvailabilityChange = (e) => {
    const { id, checked } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      availability: {
        ...prevState.availability,
        [id]: checked,
      },
    }));
  };

  const handlePriceChange = (e) => {
    const { id, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      availability: {
        ...prevState.availability,
        [id]: value,
      },
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      stayName: formState.stayName,
      stayMobile: formState.stayMobile,
      addressLine1: formState.addressLine1,
      addressLine2: formState.addressLine2,
      area: formState.area,
      city: formState.city,
      pincode: formState.pincode,
      availability: formState.availability,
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
          value={formState.stayName}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="stayMobile"
          placeholder="Mobile Number"
          className="form-control"
          value={formState.stayMobile}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine1"
          placeholder="Address Line 1"
          className="form-control"
          value={formState.addressLine1}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine2"
          placeholder="Address Line 2"
          className="form-control"
          value={formState.addressLine2}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="area"
          placeholder="Area"
          className="form-control"
          value={formState.area}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="city"
          placeholder="City"
          className="form-control"
          value={formState.city}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="pincode"
          placeholder="Pincode"
          className="form-control"
          value={formState.pincode}
          onChange={handleInputChange}
        />
      </div>

      {/* Availability */}
      <div className="mt-4">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 p-2">Occupancies</th>
              <th className="border border-gray-300 p-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {["single", "double", "triple", "quadruple"].map((occupancy) => (
              <tr key={occupancy}>
                <td className="border border-gray-300 p-2">
                  <input
                    type="checkbox"
                    id={occupancy}
                    className="form-checkbox mr-2"
                    checked={formState.availability[occupancy] || false}
                    onChange={handleAvailabilityChange}
                  />
                  {occupancy.charAt(0).toUpperCase() + occupancy.slice(1)}
                </td>
                <td className="border border-gray-300 p-2">
                  <input
                    type="text"
                    id={`${occupancy}Price`}
                    className="form-control"
                    value={formState.availability[`${occupancy}Price`] || ""}
                    onChange={handlePriceChange}
                    disabled={!formState.availability[occupancy]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

StaysPgGeneral.propTypes = {
  data: PropTypes.shape({
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    availability: PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.bool, PropTypes.string])
    ),
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default StaysPgGeneral;
