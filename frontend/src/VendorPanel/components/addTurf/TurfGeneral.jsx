import PropTypes from "prop-types";
import ImageUploadSection from "../common/ImageUploadSection";
import { useState, useEffect } from "react";

function TurfGeneral({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    featureImage: data.featureImage || null,
    productCardImage: data.productCardImage || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        featureImage: data.featureImage || prevData.featureImage,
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
      featureImage: imageData.featureImage,
      productCardImage: imageData.productCardImage,
    };
    setData(formData);

    handleTabChange("price"); // Change to the next tab
  };

  return (
    <div id="general-stayspg" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="form-group mt-12">
        <input
          type="text"
          id="stayName"
          placeholder="Name"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="stayMobile"
          placeholder="Mobile Number"
          className="form-control"
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          id="addressLine1"
          placeholder="Address Line 1"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="addressLine2"
          placeholder="Address Line 2"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="area"
          placeholder="Area"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="city"
          placeholder="City"
          className="form-control"
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="pincode"
          placeholder="Pincode"
          className="form-control"
        />
      </div>

      {/* Stays PG Images */}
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

TurfGeneral.propTypes = {
  data: PropTypes.shape({
    featureImage: PropTypes.object,
    productCardImage: PropTypes.object,
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    driveUrl: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default TurfGeneral;
