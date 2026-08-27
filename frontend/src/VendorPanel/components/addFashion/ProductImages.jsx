import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";

function ProductImages({ data, setData, handleTabChange }) {
  const [imageData, setImageData] = useState({
    featuredImage: data.featuredImage || null,
    productCardImage: data.productCardImage || null,
    productImages: data.productImages || [],
    sizeChart: data.sizeChart || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        featuredImage: data.featuredImage || prevData.featuredImage,
        productCardImage: data.productCardImage || prevData.productCardImage,
        productImages: data.productImages || prevData.productImages,
        sizeChart: data.sizeChart || prevData.sizeChart,
      }));
    }
  }, [data]);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageData((prev) => {
      if (type === "productImages") {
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
      if (type === "productImages") {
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
      productImages: imageData.productImages,
      sizeChart: imageData.sizeChart,
    };
    setData(formData);

    handleTabChange("additional"); // Change to the next tab
  };

  return (
    <div id="product-images" className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Feature Image"
          type="featuredImage"
          description="Upload a feature image for the product."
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
          title="Upload Product Images"
          type="productImages"
          description="Upload additional images for the product."
          required={false}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={true}
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Size Chart"
          type="sizeChart"
          description="Upload a size chart for the product."
          required={false}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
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

ProductImages.propTypes = {
  data: PropTypes.shape({
    featuredImage: PropTypes.object,
    productCardImage: PropTypes.object,
    productImages: PropTypes.arrayOf(PropTypes.object),
    sizeChart: PropTypes.object,
  }),
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ProductImages;
