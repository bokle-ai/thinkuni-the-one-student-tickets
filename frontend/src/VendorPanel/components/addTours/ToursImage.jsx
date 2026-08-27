import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

function ToursImage({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    featureImage: null,
    productCardImage: null,
  });

  const [driveUrl, setDriveUrl] = useState("");

  useEffect(() => {
    if (data) {
      setImageData({
        featureImage: data.featureImage || null,
        productCardImage: data.productCardImage || null,
      });
      setDriveUrl(data.driveUrl || "");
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

  const handleSubmit = () => {
    const formData = {
      ...data,
      featureImage: imageData.featureImage,
      productCardImage: imageData.productCardImage,
      driveUrl: driveUrl,
    };
    setData(formData);

    handleTabChange("special"); // Change to the next tab
  };

  return (
    <div id="course-images" className="w-full flex flex-col gap-6 mt-6">
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Feature Image"
          type="featureImage"
          description="Upload Feature image for the product."
          required={true}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Product Card Image"
          type="productCardImage"
          description="Upload Product Card image for the product."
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
          id="driveUrl"
          placeholder="Upload drive link for video , or Youtube URL for video"
          className="form-control"
          value={driveUrl}
          onChange={(e) => setDriveUrl(e.target.value)}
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

ToursImage.propTypes = {
  data: PropTypes.shape({
    featureImage: PropTypes.object,
    productCardImage: PropTypes.object,
    driveUrl: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ToursImage;
