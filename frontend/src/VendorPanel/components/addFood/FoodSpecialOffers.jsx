import ImageUploadSection from "../common/ImageUploadSection";
import { useState } from "react";
import PropTypes from "prop-types";

function FoodSpecialOffers({ data, setData }) {
  const [formState, setFormState] = useState({
    offerStartDate: data.offerStartDate || "",
    offerEndDate: data.offerEndDate || "",
    shortDescription: data.shortDescription || "",
    specialOfferImage: data.specialOfferImage || null,
    driveUrl: data.driveUrl || "",
  });

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setFormState((prev) => ({
      ...prev,
      [type]: files[0],
    }));
  };

  const removeImage = (type) => {
    setFormState((prev) => ({
      ...prev,
      [type]: null,
    }));
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    setData({
      ...data,
      offerStartDate: formState.offerStartDate,
      offerEndDate: formState.offerEndDate,
      shortDescription: formState.shortDescription,
      specialOfferImage: formState.specialOfferImage,
      driveUrl: formState.driveUrl,
    });
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <h4 className="mt-12">Special Offers</h4>

      <div className="form-group">
        <input
          type="date"
          id="offerStartDate"
          value={formState.offerStartDate}
          onChange={handleInputChange}
          placeholder="Offer Start Date"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="date"
          id="offerEndDate"
          value={formState.offerEndDate}
          onChange={handleInputChange}
          placeholder="Offer End Date"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="shortDescription"
          value={formState.shortDescription}
          onChange={handleInputChange}
          placeholder="Short Description about the Offer"
          className="form-control"
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Images Regarding the Special Offer"
          type="specialOfferImage"
          description="Upload Images Regarding the Special Offer."
          required={true}
          imageData={formState}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="driveUrl"
          value={formState.driveUrl}
          onChange={handleInputChange}
          placeholder="Google Drive URL"
          className="form-control"
        />
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save
        </button>
      </div>
    </div>
  );
}

FoodSpecialOffers.propTypes = {
  data: PropTypes.shape({
    offerStartDate: PropTypes.string,
    offerEndDate: PropTypes.string,
    shortDescription: PropTypes.string,
    specialOfferImage: PropTypes.object,
    driveUrl: PropTypes.string,
  }),
  setData: PropTypes.func.isRequired,
};

export default FoodSpecialOffers;
