import PropTypes from "prop-types";
import { useState } from "react";

function ProductGeneral({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);

  const addVariant = () => {
    setLocalData({
      ...localData,
      variants: [...localData.variants, { size: "", color: "", sku: "" }],
    });
  };

  const handleVariantChange = (index, field, value) => {
    const updatedVariants = localData.variants.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setLocalData({ ...localData, variants: updatedVariants });
  };

  const removeVariant = (index) => {
    const updatedVariants = localData.variants.filter((_, i) => i !== index);
    setLocalData({ ...localData, variants: updatedVariants });
  };

  const handleSubmit = () => {
    setData({
      ...data,
      productTitle: localData.productTitle,
      productId: localData.productId,
      productTag: localData.productTag,
      productDetails: localData.productDetails,
      variants: localData.variants,
    });

    handleTabChange("pricing"); // Change to the next tab
  };

  return (
    <div
      id="general-entertainment"
      className="w-full py-8 px-16 flex flex-col gap-6"
    >
      <div className="form-group">
        <input
          type="text"
          id="productTitle"
          placeholder="Product Title"
          className="form-control"
          value={localData.productTitle}
          onChange={(e) =>
            setLocalData({ ...localData, productTitle: e.target.value })
          }
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="productId"
          placeholder="Product Id"
          className="form-control"
          value={localData.productId}
          onChange={(e) =>
            setLocalData({ ...localData, productId: e.target.value })
          }
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="productTag"
          placeholder="Product Tag"
          className="form-control"
          value={localData.productTag}
          onChange={(e) =>
            setLocalData({ ...localData, productTag: e.target.value })
          }
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="productDetails" className="form-label">
          Product Details
        </label>
        <textarea
          name="productDetails"
          id="productDetails"
          className="form-control"
          rows={5}
          value={localData.productDetails}
          onChange={(e) =>
            setLocalData({ ...localData, productDetails: e.target.value })
          }
        ></textarea>
      </div>

      {/* Product Variants */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="productVariants" className="form-label">
          Product Variants
        </label>
        <table className="table-auto w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Size</th>
              <th className="px-4 py-2">Color</th>
              <th className="px-4 py-2">SKU</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {localData.variants.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.size}
                    onChange={(e) =>
                      handleVariantChange(index, "size", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.color}
                    onChange={(e) =>
                      handleVariantChange(index, "color", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.sku}
                    onChange={(e) =>
                      handleVariantChange(index, "sku", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <button
                    className="text-red-500"
                    onClick={() => removeVariant(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={addVariant}
        >
          Add Variant
        </button>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

ProductGeneral.propTypes = {
  data: PropTypes.shape({
    productTitle: PropTypes.string,
    productId: PropTypes.string,
    productTag: PropTypes.string,
    productDetails: PropTypes.string,
    variants: PropTypes.arrayOf(
      PropTypes.shape({
        size: PropTypes.string,
        color: PropTypes.string,
        sku: PropTypes.string,
      })
    ),
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ProductGeneral;
