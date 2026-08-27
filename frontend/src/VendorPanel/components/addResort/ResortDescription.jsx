import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import ImageUploadSection from "../common/ImageUploadSection";

function ResortDescription({ data, setData, handleTabChange }) {
  const [roomsAvailable, setRoomsAvailable] = useState(0);
  const [roomType, setRoomType] = useState([]);
  const [isFoodAvailable, setIsFoodAvailable] = useState(false);
  const [ameneities, setAmeneities] = useState({});
  const [newAmenity, setNewAmenity] = useState("");
  const [driveUrl, setDriveUrl] = useState("");

  const [imageData, setImageData] = useState({
    menuImages: [],
    featureImage: null,
    productCardImage: null,
  });

  useEffect(() => {
    if (data) {
      setRoomsAvailable(data.roomsAvailable || 0);
      setRoomType(data.roomType || []);
      setIsFoodAvailable(data.isFoodAvailable || false);
      setAmeneities(data.ameneities || {});
      setDriveUrl(data.driveUrl || "");
      setImageData({
        menuImages: data.menuImages || [],
        featureImage: data.featureImage || null,
        productCardImage: data.productCardImage || null,
      });
    }
  }, [data]);

  const handleFoodChange = (event) => {
    setIsFoodAvailable(event.target.id === "available");
  };

  const handleAmenityChange = (event) => {
    const { id, checked } = event.target;
    setAmeneities((prev) => ({
      ...prev,
      [id]: checked,
    }));
  };

  const handleAddAmenity = () => {
    if (newAmenity.trim() !== "") {
      setAmeneities((prev) => ({
        ...prev,
        [newAmenity]: false,
      }));
      setNewAmenity("");
    }
  };

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (type === "menuImages") {
      setImageData((prev) => ({
        ...prev,
        menuImages: [...prev.menuImages, ...files],
      }));
    } else {
      setImageData((prev) => ({
        ...prev,
        [type]: files[0],
      }));
    }
  };

  const removeImage = (type) => {
    setImageData((prev) => ({
      ...prev,
      [type]: type === "menuImages" ? [] : null,
    }));
  };

  const handleRoomTypeChange = (type) => {
    setRoomType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = () => {
    setData({
      ...data,
      roomsAvailable,
      roomType,
      isFoodAvailable,
      ameneities,
      menuImages: imageData.menuImages,
      featureImage: imageData.featureImage,
      productCardImage: imageData.productCardImage,
      driveUrl,
    });

    handleTabChange("price"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex items-center gap-4">
        <label htmlFor="roomsAvailable" className="form-label w-1/2">
          Rooms Available
        </label>
        <input
          type="number"
          id="roomsAvailable"
          className="form-control w-1/2"
          value={roomsAvailable}
          onChange={(e) => setRoomsAvailable(parseInt(e.target.value) || 0)}
          placeholder="Enter number of rooms available"
        />
      </div>

      <h4 className="mt-12">Room Type</h4>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {["AC", "Non-AC"].map((type) => (
          <div className="flex items-center" key={type}>
            <input
              type="checkbox"
              id={type}
              className="form-checkbox"
              checked={roomType.includes(type)}
              onChange={() => handleRoomTypeChange(type)}
            />
            <label htmlFor={type} className="form-label ml-2">
              {type}
            </label>
          </div>
        ))}
      </div>

      <h4 className="mt-12">Food</h4>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="flex items-center">
          <input
            type="radio"
            name="mess"
            id="available"
            className="form-radio"
            checked={isFoodAvailable}
            onChange={handleFoodChange}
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
            checked={!isFoodAvailable}
            onChange={handleFoodChange}
          />
          <label htmlFor="notAvailable" className="form-label ml-2">
            Not Available
          </label>
        </div>
      </div>

      {isFoodAvailable && (
        <div className="flex flex-col gap-4" id="menuImages">
          <ImageUploadSection
            title="Upload Menu Images"
            type="menuImages"
            description="Upload image for the menu."
            required={true}
            imageData={imageData}
            handleFileChange={handleFileChange}
            removeImage={removeImage}
            multiple={true}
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
              {amenity}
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

      <div className="mt-4">
        <ImageUploadSection
          title="Upload Feature Image"
          type="featureImage"
          description="Upload image for the feature."
          required={true}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>

      <div className="mt-4">
        <ImageUploadSection
          title="Upload Product Card Image"
          type="productCardImage"
          description="Upload image for the product card."
          required={true}
          imageData={imageData}
          handleFileChange={handleFileChange}
          removeImage={removeImage}
          multiple={false}
        />
      </div>

      <div className="form-group mt-4">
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

ResortDescription.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ResortDescription;
