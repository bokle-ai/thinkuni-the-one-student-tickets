import PropTypes from "prop-types";
import { useState } from "react";

function ProductPricing({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);

  const handleActualPriceChange = (e) => {
    const price = parseFloat(e.target.value);
    setLocalData({
      ...localData,
      actualPrice: price,
      studentPrice: price - (price * localData.studentOffer) / 100,
      regularPrice: price - (price * localData.regularOffer) / 100,
    });
  };

  const handleStudentOfferChange = (e) => {
    const offer = parseFloat(e.target.value);
    setLocalData({
      ...localData,
      studentOffer: offer,
      studentPrice:
        localData.actualPrice - (localData.actualPrice * offer) / 100,
    });
  };

  const handleRegularOfferChange = (e) => {
    const offer = parseFloat(e.target.value);
    setLocalData({
      ...localData,
      regularOffer: offer,
      regularPrice:
        localData.actualPrice - (localData.actualPrice * offer) / 100,
    });
  };

  const handleSubmit = () => {
    setData({
      ...data,
      actualPrice: localData.actualPrice,
      studentOffer: localData.studentOffer,
      studentPrice: localData.studentPrice,
      regularOffer: localData.regularOffer,
      regularPrice: localData.regularPrice,
    });

    handleTabChange("images"); // Change to the next tab
  };

  return (
    <div id="product-pricing" className="flex flex-col gap-4 p-4 rounded">
      <div className="form-group">
        <label htmlFor="actualPrice" className="form-label w-1/2">
          Actual Price
        </label>
        <input
          type="number"
          min={0}
          id="actualPrice"
          placeholder="0"
          className="form-control w-1/2"
          onChange={(e) => handleActualPriceChange(e)}
          value={localData.actualPrice}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentOffer" className="form-label w-1/2">
          Student Offer (in %)
        </label>
        <input
          type="number"
          min={0}
          id="studentOffer"
          placeholder="0"
          className="form-control w-1/2"
          onChange={(e) => handleStudentOfferChange(e)}
          value={localData.studentOffer}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentPrice" className="form-label w-1/2">
          Student Price
        </label>
        <input
          type="text"
          id="studentPrice"
          placeholder="0"
          className="form-control w-1/2"
          value={localData.studentPrice}
          disabled
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularOffer" className="form-label w-1/2">
          Regular Offer (in %)
        </label>
        <input
          type="number"
          min={0}
          id="regularOffer"
          placeholder="0"
          className="form-control w-1/2"
          onChange={(e) => handleRegularOfferChange(e)}
          value={localData.regularOffer}
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularPrice" className="form-label w-1/2">
          Regular Price After Offer
        </label>
        <input
          type="number"
          id="regularPrice"
          placeholder="0"
          className="form-control w-1/2"
          value={localData.regularPrice}
          disabled
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="noteVendors" className="form-label">
          Note to Vendors
        </label>
        <textarea
          name="noteVendors"
          id="noteVendors"
          className="form-control !text-xl"
          rows={5}
          value={
            "Please note that the student price should be less than the regular price. If the student price is greater than the regular price, the regular price will be considered as the student price."
          }
          disabled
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

ProductPricing.propTypes = {
  data: PropTypes.shape({
    actualPrice: PropTypes.number.isRequired,
    studentOffer: PropTypes.number.isRequired,
    studentPrice: PropTypes.number.isRequired,
    regularOffer: PropTypes.number.isRequired,
    regularPrice: PropTypes.number.isRequired,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ProductPricing;
