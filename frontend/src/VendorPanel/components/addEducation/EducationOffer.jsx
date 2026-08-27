import PropTypes from "prop-types";
import { useState } from "react";

function EducationOffer({ data, setData, handleTabChange }) {
  const [formState, setFormState] = useState({
    actualPrice: data.actualPrice || 0,
    studentOffer: data.studentOffer || 0,
    studentPrice: data.studentPrice || 0,
    regularOffer: data.regularOffer || 0,
    regularPrice: data.regularPrice || 0,
  });

  const handleActualPriceChange = (e) => {
    const price = parseFloat(e.target.value) || 0;
    setFormState((prevState) => ({
      ...prevState,
      actualPrice: price,
      studentPrice: price - (price * prevState.studentOffer) / 100,
      regularPrice: price - (price * prevState.regularOffer) / 100,
    }));
  };

  const handleStudentOfferChange = (e) => {
    const offer = parseFloat(e.target.value) || 0;
    setFormState((prevState) => ({
      ...prevState,
      studentOffer: offer,
      studentPrice:
        prevState.actualPrice - (prevState.actualPrice * offer) / 100,
    }));
  };

  const handleRegularOfferChange = (e) => {
    const offer = parseFloat(e.target.value) || 0;
    setFormState((prevState) => ({
      ...prevState,
      regularOffer: offer,
      regularPrice:
        prevState.actualPrice - (prevState.actualPrice * offer) / 100,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      actualPrice: formState.actualPrice,
      studentOffer: formState.studentOffer,
      studentPrice: formState.studentPrice,
      regularOffer: formState.regularOffer,
      regularPrice: formState.regularPrice,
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
          value={formState.actualPrice}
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
          value={formState.studentOffer}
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
          value={formState.studentPrice}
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
          value={formState.regularOffer}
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
          value={formState.regularPrice}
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

EducationOffer.propTypes = {
  data: PropTypes.shape({
    actualPrice: PropTypes.number,
    studentOffer: PropTypes.number,
    studentPrice: PropTypes.number,
    regularOffer: PropTypes.number,
    regularPrice: PropTypes.number,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default EducationOffer;
