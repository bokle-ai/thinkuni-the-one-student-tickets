import { useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";

function TurfPrice({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState({
    ...data,
    variants: data.variants || [],
  });

  const addVariant = () => {
    setLocalData((prevData) => ({
      ...prevData,
      variants: [
        ...prevData.variants,
        { slotId: "", fromTime: "", toTime: "" },
      ],
    }));
  };

  const handleVariantChange = (index, field, value) => {
    const updatedVariants = localData.variants.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setLocalData((prevData) => ({ ...prevData, variants: updatedVariants }));
  };

  const removeVariant = (index) => {
    const updatedVariants = localData.variants.filter((_, i) => i !== index);
    setLocalData((prevData) => ({ ...prevData, variants: updatedVariants }));
  };

  const handleInputChange = (field, value) => {
    setLocalData((prevData) => ({ ...prevData, [field]: value }));
  };

  const calculatePrices = useCallback(() => {
    const studentPrice =
      localData.price - (localData.price * (localData.studentOffer || 0)) / 100;
    const generalPrice =
      localData.price - (localData.price * (localData.generalOffer || 0)) / 100;

    setLocalData((prevData) => ({
      ...prevData,
      studentPrice: studentPrice.toFixed(2),
      generalPrice: generalPrice.toFixed(2),
    }));
  }, [localData.price, localData.studentOffer, localData.generalOffer]);

  useEffect(() => {
    calculatePrices();
  }, [calculatePrices]);

  const handleSubmit = () => {
    setData({
      ...data,
      availability: localData.availability,
      variants: localData.variants,
      price: localData.price,
      studentOffer: localData.studentOffer,
      generalOffer: localData.generalOffer,
      studentPrice: localData.studentPrice,
      generalPrice: localData.generalPrice,
    });

    handleTabChange("special"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex flex-col items-start gap-4">
        <label htmlFor="availability" className="form-label">
          Availability
        </label>
        <input
          type="date"
          id="availability"
          className="form-control w-1/2"
          value={localData.availability}
          onChange={(e) => handleInputChange("availability", e.target.value)}
        />
      </div>

      {/* Slot Variants */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="slotVariants" className="form-label">
          Slot Variants
        </label>
        <table className="table-auto w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Slot ID</th>
              <th className="px-4 py-2">From Time</th>
              <th className="px-4 py-2">To Time</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {localData.variants.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.slotId}
                    onChange={(e) =>
                      handleVariantChange(index, "slotId", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="time"
                    value={variant.fromTime}
                    onChange={(e) =>
                      handleVariantChange(index, "fromTime", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="time"
                    value={variant.toTime}
                    onChange={(e) =>
                      handleVariantChange(index, "toTime", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <button
                    className="text-red-500"
                    onClick={() => removeVariant(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={addVariant}
        >
          Add Slot
        </button>
      </div>

      {/* Slot Price */}
      <div className="mt-6 w-full flex flex-col gap-4">
        <div className="w-full flex items-center gap-4">
          <label htmlFor="price" className="form-label w-1/2">
            Actual Price Per Slot
          </label>
          <input
            type="number"
            id="price"
            className="form-control w-1/2"
            placeholder="Enter price"
            value={localData.price}
            onChange={(e) => handleInputChange("price", e.target.value)}
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="studentOffer" className="form-label w-1/2">
            Student Offer (in %)
          </label>
          <input
            type="number"
            id="studentOffer"
            className="form-control w-1/2"
            placeholder="Enter Student Offer"
            value={localData.studentOffer}
            onChange={(e) => handleInputChange("studentOffer", e.target.value)}
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="generalOffer" className="form-label w-1/2">
            General Offer (in %)
          </label>
          <input
            type="number"
            id="generalOffer"
            className="form-control w-1/2"
            placeholder="Enter General Offer"
            value={localData.generalOffer}
            onChange={(e) => handleInputChange("generalOffer", e.target.value)}
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="studentPrice" className="form-label w-1/2">
            Calculated Price For Student Profiles
          </label>
          <input
            type="number"
            id="studentPrice"
            className="form-control w-1/2"
            value={localData.studentPrice}
            disabled
          />
        </div>
        <div className="w-full flex items-center gap-4">
          <label htmlFor="generalPrice" className="form-label w-1/2">
            Calculated Price For General Profiles
          </label>
          <input
            type="number"
            id="generalPrice"
            className="form-control w-1/2"
            value={localData.generalPrice}
            disabled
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

TurfPrice.propTypes = {
  data: PropTypes.shape({
    availability: PropTypes.string,
    variants: PropTypes.arrayOf(
      PropTypes.shape({
        slotId: PropTypes.string,
        fromTime: PropTypes.string,
        toTime: PropTypes.string,
      })
    ),
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    studentOffer: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    generalOffer: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    studentPrice: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    generalPrice: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default TurfPrice;
