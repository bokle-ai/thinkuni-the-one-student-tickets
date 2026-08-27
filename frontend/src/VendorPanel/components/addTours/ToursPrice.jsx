import PropTypes from "prop-types";
import { useState } from "react";

function ToursPrice({ data, setData, handleTabChange }) {
  const [localData, setLocalData] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addItinerary = () => {
    if (title.trim() && description.trim()) {
      const updatedItineraries = [
        ...localData.itenaries,
        { title: title.trim(), description: description.trim() },
      ];
      setLocalData({ ...localData, itenaries: updatedItineraries });
      setTitle("");
      setDescription("");
      setShowForm(false); // Hide form after adding
    }
  };

  const removeItinerary = (index) => {
    const updatedItineraries = localData.itenaries.filter(
      (_, i) => i !== index
    );
    setLocalData({ ...localData, itenaries: updatedItineraries });
  };

  const handleActualPriceChange = (e) => {
    const price = parseFloat(e.target.value);
    const studentPrice = price - (price * localData.studentOffer) / 100;
    const regularPrice = price - (price * localData.regularOffer) / 100;
    setLocalData({
      ...localData,
      actualPrice: price,
      studentPrice,
      regularPrice,
    });
  };

  const handleStudentOfferChange = (e) => {
    const offer = parseFloat(e.target.value);
    const studentPrice =
      localData.actualPrice - (localData.actualPrice * offer) / 100;
    setLocalData({ ...localData, studentOffer: offer, studentPrice });
  };

  const handleRegularOfferChange = (e) => {
    const offer = parseFloat(e.target.value);
    const regularPrice =
      localData.actualPrice - (localData.actualPrice * offer) / 100;
    setLocalData({ ...localData, regularOffer: offer, regularPrice });
  };

  const handleSubmit = () => {
    setData({
      ...data,
      itenaries: localData.itenaries,
      actualPrice: localData.actualPrice,
      studentOffer: localData.studentOffer,
      studentPrice: localData.studentPrice,
      regularOffer: localData.regularOffer,
      regularPrice: localData.regularPrice,
    });

    handleTabChange("images"); // Move to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <h4>Itinerary</h4>

      {/* Render Itineraries */}
      {localData.itenaries.length > 0 && (
        <div className="mt-4">
          {localData.itenaries.map((itinerary, index) => (
            <div
              key={index}
              className="border p-3 rounded mt-2 flex justify-between"
            >
              <div>
                <p className="font-bold">{itinerary.title}</p>
                <p>{itinerary.description}</p>
              </div>
              <button
                className="text-red-500"
                onClick={() => removeItinerary(index)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Show Add Itinerary Button Initially */}
      {!showForm && (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => setShowForm(true)}
        >
          Add Itinerary
        </button>
      )}

      {/* Itinerary Input Fields */}
      {showForm && (
        <div className="mt-3 p-4 border rounded">
          <input
            type="text"
            placeholder="Enter title"
            className="form-control border rounded px-2 py-1 w-full mb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter description"
            className="form-control border rounded px-2 py-1 w-full mb-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={addItinerary}
            >
              Add
            </button>
            <button
              className="ml-2 text-red-500"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="actualPrice" className="form-label w-1/2">
          Actual Price
        </label>
        <input
          type="number"
          id="actualPrice"
          placeholder="Actual Price"
          className="form-control w-1/2"
          value={localData.actualPrice}
          onChange={handleActualPriceChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentOffer" className="form-label w-1/2">
          Student Offer
        </label>
        <input
          type="number"
          id="studentOffer"
          placeholder="Student Offer"
          className="form-control w-1/2"
          value={localData.studentOffer}
          onChange={handleStudentOfferChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="studentPrice" className="form-label w-1/2">
          Student Price
        </label>
        <input
          type="text"
          id="studentPrice"
          placeholder="Student Price"
          className="form-control w-1/2"
          value={localData.studentPrice}
          disabled
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularOffer" className="form-label w-1/2">
          Regular Offer
        </label>
        <input
          type="number"
          id="regularOffer"
          placeholder="Regular Offer"
          className="form-control w-1/2"
          value={localData.regularOffer}
          onChange={handleRegularOfferChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="regularPrice" className="form-label w-1/2">
          Regular Price After Offer
        </label>
        <input
          type="number"
          id="regularPrice"
          placeholder="Regular Price"
          className="form-control w-1/2"
          value={localData.regularPrice}
          disabled
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="noteVendors" className="form-label">
          Note to Vendors
        </label>
        <textarea
          name="noteVendors"
          id="noteVendors"
          className="form-control !text-lg"
          value={`- Please make sure to fill the correct pricing details.
- The student price should be less than the regular price.
- The student offer should be less than the regular offer.
- The regular price should be greater than the student price.
- The regular offer should be greater than the student offer.`}
          rows={5}
          disabled
        ></textarea>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

ToursPrice.propTypes = {
  data: PropTypes.shape({
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    shortDescription: PropTypes.string,
    itenaries: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        description: PropTypes.string,
      })
    ),
    actualPrice: PropTypes.number,
    studentOffer: PropTypes.number,
    studentPrice: PropTypes.number,
    regularOffer: PropTypes.number,
    regularPrice: PropTypes.number,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default ToursPrice;
