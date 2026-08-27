import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import ImageUploadSection from "../common/ImageUploadSection";

function TurfSpecial({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    specialOfferImage: data.specialOfferImage || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        specialOfferImage: data.specialOfferImage || prevData.specialOfferImage,
      }));
    }
  }, [data]);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageData((prev) => ({
      ...prev,
      [type]: files[0],
    }));
  };

  const removeImage = (type) => {
    setImageData((prev) => ({
      ...prev,
      [type]: null,
    }));
  };

  const handleInputChange = (field, value) => {
    setData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    const formData = {
      ...data,
      specialOfferImage: imageData.specialOfferImage,
    };
    setData(formData);

    handleTabChange("additional"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <h4>Special Offers</h4>

      <div className="w-full flex items-center gap-4">
        <label htmlFor="offerStartDate" className="form-label w-1/2">
          Offer Start Date
        </label>
        <input
          type="date"
          id="offerStartDate"
          className="form-control w-1/2"
          value={data.offerStartDate}
          onChange={(e) => handleInputChange("offerStartDate", e.target.value)}
        />
      </div>
      <div className="w-full flex items-center gap-4">
        <label htmlFor="offerEndDate" className="form-label w-1/2">
          Offer End Date
        </label>
        <input
          type="date"
          id="offerEndDate"
          className="form-control w-1/2"
          value={data.offerEndDate}
          onChange={(e) => handleInputChange("offerEndDate", e.target.value)}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="specialDescription"
          placeholder="Short Description of the Special Offer"
          className="form-control"
          value={data.specialDescription}
          onChange={(e) =>
            handleInputChange("specialDescription", e.target.value)
          }
        />
      </div>
      <div className="flex flex-col gap-4" id="specialImage">
        <p>Upload Images Regarding The Special Offer</p>
        <ImageUploadSection
          title="Upload Special Offer Image"
          type="specialOfferImage"
          description="Upload Special Offer image for the product."
          required={true}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="specialDriveUrl"
          placeholder="Upload drive link for video , or Youtube URL for video"
          className="form-control"
          value={data.specialDriveUrl}
          onChange={(e) => handleInputChange("specialDriveUrl", e.target.value)}
        />
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

TurfSpecial.propTypes = {
  data: PropTypes.shape({
    offerStartDate: PropTypes.string,
    offerEndDate: PropTypes.string,
    specialDescription: PropTypes.string,
    specialOfferImage: PropTypes.object,
    specialDriveUrl: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default TurfSpecial;
