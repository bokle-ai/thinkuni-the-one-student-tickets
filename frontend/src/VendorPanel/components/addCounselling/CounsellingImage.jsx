import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";

function CounsellingImage({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    featuredImage: data.featuredImage || null,
    productCardImage: data.productCardImage || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        featuredImage: data.featuredImage || prevData.featuredImage,
        productCardImage: data.productCardImage || prevData.productCardImage,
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

  const handleSubmit = () => {
    const formData = {
      ...data,
      featuredImage: imageData.featuredImage,
      productCardImage: imageData.productCardImage,
    };
    setData(formData);

    handleTabChange("additional"); // Change to the next tab
  };

  return (
    <div
      id="course-images"
      className="w-full py-8 px-16 flex flex-col gap-6 mt-12"
    >
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Feature Image"
          type="featuredImage"
          description="Upload a feature image for the counselling session."
          required={true}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Feature Image for Product Card"
          type="productCardImage"
          description="Upload a feature image for the product card."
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
          placeholder="Google Drive URL"
          className="form-control"
          value={data.driveUrl || ""}
          onChange={(e) =>
            setData((prev) => ({ ...prev, driveUrl: e.target.value }))
          }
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

CounsellingImage.propTypes = {
  data: PropTypes.shape({
    featuredImage: PropTypes.object,
    productCardImage: PropTypes.object,
    driveUrl: PropTypes.string,
  }),
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CounsellingImage;
