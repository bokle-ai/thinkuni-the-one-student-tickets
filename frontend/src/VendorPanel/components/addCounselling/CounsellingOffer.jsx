import PropTypes from "prop-types";
import { useState } from "react";

function CounsellingOffer({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);

  const {
    actualPrice,
    studentOffer,
    studentPrice,
    regularOffer,
    regularPrice,
  } = localData;

  const handleActualPriceChange = (e) => {
    const price = parseFloat(e.target.value) || 0;
    setLocalData({
      ...localData,
      actualPrice: price,
      studentPrice: price - (price * localData.studentOffer) / 100,
      regularPrice: price - (price * localData.regularOffer) / 100,
    });
  };

  const handleStudentOfferChange = (e) => {
    const offer = parseFloat(e.target.value) || 0;
    setLocalData({
      ...localData,
      studentOffer: offer,
      studentPrice:
        localData.actualPrice - (localData.actualPrice * offer) / 100,
    });
  };

  const handleRegularOfferChange = (e) => {
    const offer = parseFloat(e.target.value) || 0;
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

    handleTabChange("instructor"); // Change to the next tab
  };

  return (
    <div
      id="education-pricing"
      className="w-full py-8 px-16 flex flex-col gap-4 p-4 rounded"
    >
      <div className="form-group">
        <label htmlFor="actualPrice" className="form-label w-1/2">
          Actual Price
        </label>
        <input
          type="number"
          id="actualPrice"
          placeholder="Actual Price"
          className="form-control w-1/2"
          value={actualPrice}
          onChange={handleActualPriceChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentOffer" className="form-label w-1/2">
          Student Offer
        </label>
        <input
          type="number"
          id="studentOffer"
          placeholder="Student Offer"
          className="form-control w-1/2"
          value={studentOffer}
          onChange={handleStudentOfferChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentPrice" className="form-label w-1/2">
          Student Price
        </label>
        <input
          type="text"
          id="studentPrice"
          placeholder="Student Price"
          className="form-control w-1/2"
          value={studentPrice}
          disabled
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularOffer" className="form-label w-1/2">
          Regular Offer
        </label>
        <input
          type="number"
          id="regularOffer"
          placeholder="Regular Offer"
          className="form-control w-1/2"
          value={regularOffer}
          onChange={handleRegularOfferChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularPrice" className="form-label w-1/2">
          Regular Price After Offer
        </label>
        <input
          type="number"
          id="regularPrice"
          placeholder="Regular Price"
          className="form-control w-1/2"
          value={regularPrice}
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
          className="form-control !text-lg"
          value={`- Please make sure to fill the correct pricing details.
- The student price should be less than the regular price.
- The student offer should be less than the regular offer.
- The regular price should be greater than the student price.
- The regular offer should be greater than the student offer.`}
          rows={5}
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

CounsellingOffer.propTypes = {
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

export default CounsellingOffer;
