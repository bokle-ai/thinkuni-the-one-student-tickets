import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import ImageUploadSection from "../common/ImageUploadSection";

function StaysPgDescription({ data, setData, handleTabChange }) {
  const [isMessAvailable, setIsMessAvailable] = useState(data.messAvailable);
  const [ameneities, setAmeneities] = useState(data.ameneties);
  const [newAmenity, setNewAmenity] = useState("");
  const [imageData, setImageData] = useState({
    menuImage: data.menuImage || null,
  });

  useEffect(() => {
    setIsMessAvailable(data.messAvailable);
    setAmeneities(data.ameneties);
    if (data) {
      setImageData((prevData) => ({
        menuImage: data.menuImage || prevData.menuImage,
      }));
    }
  }, [data]);

  const handleMessChange = (event) => {
    const isAvailable = event.target.id === "available";
    setIsMessAvailable(isAvailable);
    setData((prev) => ({ ...prev, messAvailable: isAvailable }));
  };

  const handleAmenityChange = (event) => {
    const { id, checked } = event.target;
    const updatedAmenities = { ...ameneities, [id]: checked };
    setAmeneities(updatedAmenities);
    setData((prev) => ({ ...prev, ameneties: updatedAmenities }));
  };

  const handleAddAmenity = () => {
    if (newAmenity.trim() !== "") {
      const updatedAmenities = { ...ameneities, [newAmenity]: false };
      setAmeneities(updatedAmenities);
      setData((prev) => ({ ...prev, ameneties: updatedAmenities }));
      setNewAmenity("");
    }
  };

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const updatedImageData = { ...imageData, [type]: files[0] };
    setImageData(updatedImageData);
  };

  const removeImage = (type) => {
    const updatedImageData = { ...imageData, [type]: null };
    setImageData(updatedImageData);
  };

  const handleSubmit = () => {
    setData((prev) => ({
      ...prev,
      messAvailable: isMessAvailable,
      ameneties: ameneities,
      menuImage: imageData.menuImage,
    }));

    handleTabChange("additional"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="accomadationDescription" className="form-label">
          Accomadation Description
        </label>
        <textarea
          name="accomadationDescription"
          id="accomadationDescription"
          className="form-control"
          rows={5}
          value={data.stayDescription}
          onChange={(e) =>
            setData((prev) => ({ ...prev, stayDescription: e.target.value }))
          }
        ></textarea>
      </div>

      <h4 className="mt-12">Categories</h4>
      <div className="grid grid-cols-3 gap-4 mt-4">
        {Object.keys(data.category).map((category) => (
          <div className="flex items-center" key={category}>
            <input
              type="checkbox"
              id={category}
              className="form-checkbox"
              checked={data.category[category]}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  category: {
                    ...prev.category,
                    [category]: e.target.checked,
                  },
                }))
              }
            />
            <label htmlFor={category} className="form-label ml-2">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </label>
          </div>
        ))}
      </div>

      <h4 className="mt-12">Room Type</h4>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {Object.keys(data.roomType).map((roomType) => (
          <div className="flex items-center" key={roomType}>
            <input
              type="checkbox"
              id={roomType}
              className="form-checkbox"
              checked={data.roomType[roomType]}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  roomType: {
                    ...prev.roomType,
                    [roomType]: e.target.checked,
                  },
                }))
              }
            />
            <label htmlFor={roomType} className="form-label ml-2">
              {roomType.toUpperCase()}
            </label>
          </div>
        ))}
      </div>

      <h4 className="mt-12">Mess</h4>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="flex items-center">
          <input
            type="radio"
            name="mess"
            id="available"
            className="form-radio"
            checked={isMessAvailable}
            onChange={handleMessChange}
          />
          <label htmlFor="available" className="form-label ml-2">
            Available
          </label>
        </div>
        <div className="flex items-center">
          <input
            type="radio"
            name="mess"
            id="notAvailable"
            className="form-radio"
            checked={!isMessAvailable}
            onChange={handleMessChange}
          />
          <label htmlFor="notAvailable" className="form-label ml-2">
            Not Available
          </label>
        </div>
      </div>

      {isMessAvailable && (
        <div className="flex flex-col gap-4" id="menuImages">
          <ImageUploadSection
            title="Upload Menu Image"
            type="MenuImage"
            description="Upload Menu image for the mess."
            required={true}
            imageData={imageData}
            handleFileChange={handleFileChange}
            removeImage={removeImage}
            multiple={false}
          />
        </div>
      )}

      <h4 className="mt-12">Amenities</h4>
      <div className="grid grid-cols-3 gap-4 mt-4">
        {Object.keys(ameneities).map((amenity) => (
          <div className="flex items-center" key={amenity}>
            <input
              type="checkbox"
              id={amenity}
              className="form-checkbox"
              checked={ameneities[amenity]}
              onChange={handleAmenityChange}
            />
            <label htmlFor={amenity} className="form-label ml-2">
              {amenity.replace(/([A-Z])/g, " $1").trim()}
            </label>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4">
        <input
          type="text"
          value={newAmenity}
          onChange={(e) => setNewAmenity(e.target.value)}
          className="form-control"
          placeholder="Add New Amenities on your own"
        />
        <button onClick={handleAddAmenity} className="primary-button w-1/4">
          Add +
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

StaysPgDescription.propTypes = {
  data: PropTypes.shape({
    stayDescription: PropTypes.string,
    category: PropTypes.objectOf(PropTypes.bool),
    roomType: PropTypes.objectOf(PropTypes.bool),
    messAvailable: PropTypes.bool,
    menuImage: PropTypes.object,
    ameneties: PropTypes.objectOf(PropTypes.bool),
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default StaysPgDescription;
