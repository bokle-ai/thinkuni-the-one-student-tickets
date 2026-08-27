import { TfiGallery } from "react-icons/tfi";
import PropTypes from "prop-types";

const ImageUploadSection = ({
  title,
  type,
  description,
  required,
  imageData,
  handleFileChange,
  removeImage,
  multiple,
}) => {
  return (
    <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {title} {required && <span className="text-red-500">*</span>}
        </h3>
      </div>
      {description && (
        <p className="text-gray-600 text-sm mb-4">{description}</p>
      )}

      <div className="mb-4">
        <label
          htmlFor={`upload-${type}`}
          className="cursor-pointer bg-orange-50 hover:bg-orange-100 text-orange-600 px-4 py-2 rounded-md border border-orange-200 flex items-center justify-center w-full transition duration-300"
        >
          <TfiGallery className="mr-3" />
          {multiple ? "Add Images" : "Choose File"}
        </label>
        <input
          id={`upload-${type}`}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileChange(e, type)}
          className="hidden"
          multiple={multiple}
        />
      </div>

      {!multiple
        ? imageData[type] && (
            <div className="mt-4 relative group">
              <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                {typeof imageData[type] === "string" ? (
                  <img
                    src={imageData[type]}
                    alt={`${title} preview`}
                    className="w-full h-48 object-contain"
                  />
                ) : (
                  <img
                    src={URL.createObjectURL(imageData[type])}
                    alt={`${title} preview`}
                    className="w-full h-48 object-contain"
                  />
                )}
                <button
                  onClick={() => removeImage(type)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          )
        : imageData[type].length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {imageData[type].map((img, index) => (
                <div
                  key={index}
                  className="relative group rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
                >
                  {typeof img === "string" ? (
                    <img
                      src={img}
                      alt={`${imageData[type]} ${index}`}
                      className="w-full h-32 object-cover"
                    />
                  ) : (
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`${imageData[type]} ${index}`}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <button
                    onClick={() => removeImage(type, index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      ></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
    </div>
  );
};

ImageUploadSection.propTypes = {
  title: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  description: PropTypes.string,
  required: PropTypes.bool,
  imageData: PropTypes.object.isRequired,
  handleFileChange: PropTypes.func.isRequired,
  removeImage: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
};

export default ImageUploadSection;
