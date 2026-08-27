import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
function FoodImages({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    featuredImage: data.featuredImage || null,
    productCardImage: data.productCardImage || null,
    additionalImages: data.additionalImages || [],
    menuImages: data.menuImages || [],
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        featuredImage: data.featuredImage || prevData.featuredImage,
        productCardImage: data.productCardImage || prevData.productCardImage,
        additionalImages: data.additionalImages || prevData.additionalImages,
        menuImages: data.menuImages || prevData.menuImages,
      }));
    }
  }, [data]);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageData((prev) => {
      if (type === "additionalImages" || type === "menuImages") {
        return {
          ...prev,
          [type]: [...prev[type], ...files],
        };
      }
      return {
        ...prev,
        [type]: files[0],
      };
    });
  };

  const removeImage = (type, index = null) => {
    setImageData((prev) => {
      if (type === "additionalImages" || type === "menuImages") {
        const updatedImages = [...prev[type]];
        updatedImages.splice(index, 1);
        return {
          ...prev,
          [type]: updatedImages,
        };
      }
      return {
        ...prev,
        [type]: null,
      };
    });
  };

  const handleSubmit = () => {
    const formData = {
      ...data,
      featuredImage: imageData.featuredImage,
      productCardImage: imageData.productCardImage,
      additionalImages: imageData.additionalImages,
      menuImages: imageData.menuImages,
    };
    setData(formData);

    handleTabChange("additional"); // Change to the next tab
  };
  return (
    <div
      id="restaurant-images"
      className="w-full py-8 px-16 flex flex-col gap-6 mt-12"
    >
      {/* Food Images */}
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Restaurant Feature Image"
          type="featuredImage"
          description="Upload a feature image for the restaurant."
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
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Restaurant Additional Images"
          type="additionalImages"
          description="Upload additional images for the restaurant."
          required={false}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={true}
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Restaurant Menu Images"
          type="menuImages"
          description="Upload menu images for the restaurant."
          required={false}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={true}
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

FoodImages.propTypes = {
  data: PropTypes.shape({
    featuredImage: PropTypes.object,
    productCardImage: PropTypes.object,
    additionalImages: PropTypes.arrayOf(PropTypes.object),
    menuImages: PropTypes.arrayOf(PropTypes.object),
  }),
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default FoodImages;
