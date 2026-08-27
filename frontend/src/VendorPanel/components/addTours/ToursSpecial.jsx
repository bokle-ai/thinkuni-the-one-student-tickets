import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

function ToursSpecial({ data, setData, handleTabChange }) {
  const [specialState, setSpecialState] = useState({
    offerStartDate: "",
    offerEndDate: "",
    specialDescription: "",
    driveUrlSpecial: "",
  });

  const [imageData, setImageData] = useState({
    specialOfferImage: null,
  });

  useEffect(() => {
    if (data) {
      setSpecialState({
        offerStartDate: data.offerStartDate || "",
        offerEndDate: data.offerEndDate || "",
        specialDescription: data.specialDescription || "",
        driveUrlSpecial: data.driveUrlSpecial || "",
      });

      setImageData({
        specialOfferImage: data.specialOfferImage || null,
      });
    }
  }, [data]);

  const handleInputChange = (field, value) => {
    setSpecialState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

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

  const handleSubmit = () => {
    const formData = {
      ...data,
      ...specialState,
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
          value={specialState.offerStartDate}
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
          value={specialState.offerEndDate}
          onChange={(e) => handleInputChange("offerEndDate", e.target.value)}
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          id="specialDescription"
          placeholder="Short Description of the Special Offer"
          className="form-control"
          value={specialState.specialDescription}
          onChange={(e) =>
            handleInputChange("specialDescription", e.target.value)
          }
        />
      </div>

      <div className="flex flex-col gap-4" id="specialImage">
        <ImageUploadSection
          title="Upload special offer image"
          type="specialOfferImage"
          description="Upload image for the special offer."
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
          id="driveUrlSpecial"
          placeholder="Upload drive link for video , or Youtube URL for video"
          className="form-control"
          value={specialState.driveUrlSpecial}
          onChange={(e) => handleInputChange("driveUrlSpecial", e.target.value)}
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

ToursSpecial.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ToursSpecial;
