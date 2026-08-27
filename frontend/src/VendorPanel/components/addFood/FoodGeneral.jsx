import { useState } from "react";
import PropTypes from "prop-types";

function FoodGeneral({ data, setData, handleTabChange }) {
  const [formData, setFormData] = useState(data);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    if (id in formData.restaurantAddress) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        restaurantAddress: {
          ...prevFormData.restaurantAddress,
          [id]: value,
        },
      }));
    } else {
      setFormData((prevFormData) => ({
        ...prevFormData,
        [id]: value,
      }));
    }
  };

  const handleSubmit = () => {
    setData({
      ...data,
      restaurantName: formData.restaurantName,
      restaurantContact: formData.restaurantContact,
      restaurantTag: formData.restaurantTag,
      aboutRestaurant: formData.aboutRestaurant,
      restaurantAddress: {
        ...formData.restaurantAddress,
      },
    });

    handleTabChange("offers"); // Change to the next tab
  };

  return (
    <div id="general-food" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="form-group">
        <input
          type="text"
          id="restaurantName"
          placeholder="Restaurant Name"
          className="form-control"
          value={formData.restaurantName}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="number"
          id="restaurantContact"
          placeholder="Restaurant Contact"
          className="form-control"
          value={formData.restaurantContact}
          onChange={handleInputChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="restaurantTag"
          placeholder="Restaurant Tag"
          className="form-control"
          value={formData.restaurantTag}
          onChange={handleInputChange}
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="aboutRestaurant" className="form-label">
          About The Restaurant
        </label>
        <textarea
          name="aboutRestaurant"
          id="aboutRestaurant"
          className="form-control"
          rows={5}
          value={formData.aboutRestaurant}
          onChange={handleInputChange}
        ></textarea>
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="restaurantAddress" className="form-label">
          Restaurant Address
        </label>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <input
            type="text"
            id="pincode"
            placeholder="Pincode"
            className="form-control"
            value={formData.restaurantAddress.pincode}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="doorNumber"
            placeholder="Door Number"
            className="form-control"
            value={formData.restaurantAddress.doorNumber}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="firstLine"
            placeholder="First Line"
            className="form-control"
            value={formData.restaurantAddress.firstLine}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="secondLine"
            placeholder="Second Line"
            className="form-control"
            value={formData.restaurantAddress.secondLine}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="city"
            placeholder="City"
            className="form-control"
            value={formData.restaurantAddress.city}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="landmark"
            placeholder="Landmark"
            className="form-control"
            value={formData.restaurantAddress.landmark}
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="restaurantAddress" className="form-label">
          Restaurant Location
        </label>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="form-group">
          <input
            type="text"
            id="latitude"
            placeholder="Latitude"
            className="form-control"
            value={formData.restaurantAddress.latitude}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="longitude"
            placeholder="Longitude"
            className="form-control"
            value={formData.restaurantAddress.longitude}
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

FoodGeneral.propTypes = {
  data: PropTypes.shape({
    restaurantName: PropTypes.string.isRequired,
    restaurantContact: PropTypes.string.isRequired,
    restaurantTag: PropTypes.string.isRequired,
    aboutRestaurant: PropTypes.string.isRequired,
    restaurantAddress: PropTypes.shape({
      pincode: PropTypes.string.isRequired,
      doorNumber: PropTypes.string.isRequired,
      firstLine: PropTypes.string.isRequired,
      secondLine: PropTypes.string.isRequired,
      city: PropTypes.string.isRequired,
      landmark: PropTypes.string.isRequired,
      latitude: PropTypes.string.isRequired,
      longitude: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default FoodGeneral;
