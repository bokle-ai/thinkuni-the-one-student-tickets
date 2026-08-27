import PropTypes from "prop-types";
import ImageUploadSection from "../common/ImageUploadSection";
import { useState, useEffect } from "react";

function StaysPgAdditional({ data, setData }) {
  const [faqs, setFaqs] = useState(data.faqs || []);
  const [showForm, setShowForm] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const addFAQ = () => {
    if (question.trim() && answer.trim()) {
      const updatedFaqs = [
        ...faqs,
        { question: question.trim(), answer: answer.trim() },
      ];
      setFaqs(updatedFaqs);
      setData({ ...data, faqs: updatedFaqs });
      setQuestion("");
      setAnswer("");
      setShowForm(false);
    }
  };

  const removeFAQ = (index) => {
    const updatedFaqs = faqs.filter((_, i) => i !== index);
    setFaqs(updatedFaqs);
    setData({ ...data, faqs: updatedFaqs });
  };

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

    const updatedImageData = { ...imageData, [type]: files[0] };
    setImageData(updatedImageData);
    setData({ ...data, [type]: files[0] });
  };

  const removeImage = (type) => {
    const updatedImageData = { ...imageData, [type]: null };
    setImageData(updatedImageData);
    setData({ ...data, [type]: null });
  };

  const handleSubmit = () => {
    const formData = {
      ...data,
      featureImage: imageData.featureImage,
      productCardImage: imageData.productCardImage,
      faqs,
    };
    setData(formData);
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      {/* Stays PG Images */}
      <div id="course-images">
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
            placeholder="Upload drive link for video, or Youtube URL for video"
            className="form-control"
            value={data.driveUrl}
            onChange={(e) => setData({ ...data, driveUrl: e.target.value })}
          />
        </div>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="termsAndConditions" className="form-label">
          Terms and Conditions
        </label>
        <textarea
          name="termsAndConditions"
          id="termsAndConditions"
          className="form-control"
          rows={5}
          value={data.termsAndConditions}
          onChange={(e) =>
            setData({ ...data, termsAndConditions: e.target.value })
          }
        ></textarea>
      </div>

      <h4>FAQ</h4>

      {/* Render FAQs */}
      {faqs.length > 0 && (
        <div className="mt-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border p-3 rounded mt-2 flex justify-between"
            >
              <div>
                <p className="font-bold">{faq.question}</p>
                <p>{faq.answer}</p>
              </div>
              <button className="text-red-500" onClick={() => removeFAQ(index)}>
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Show Add FAQ Button Initially */}
      {!showForm && (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => setShowForm(true)}
        >
          Add FAQ
        </button>
      )}

      {/* FAQ Input Fields */}
      {showForm && (
        <div className="mt-3 p-4 border rounded">
          <input
            type="text"
            placeholder="Enter question"
            className="form-control border rounded px-2 py-1 w-full mb-2"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter answer"
            className="form-control border rounded px-2 py-1 w-full mb-2"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <div className="flex">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={addFAQ}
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

      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save
        </button>
      </div>
    </div>
  );
}

StaysPgAdditional.propTypes = {
  data: PropTypes.shape({
    stayName: PropTypes.string,
    stayMobile: PropTypes.string,
    addressLine1: PropTypes.string,
    addressLine2: PropTypes.string,
    area: PropTypes.string,
    city: PropTypes.string,
    pincode: PropTypes.string,
    availability: PropTypes.object,
    stayDescription: PropTypes.string,
    category: PropTypes.shape({
      men: PropTypes.bool,
      women: PropTypes.bool,
      unisex: PropTypes.bool,
    }),
    roomType: PropTypes.shape({
      ac: PropTypes.bool,
      nonAc: PropTypes.bool,
    }),
    messAvailable: PropTypes.bool,
    menuImage: PropTypes.object,
    ameneties: PropTypes.objectOf(PropTypes.bool),
    featureImage: PropTypes.object,
    productCardImage: PropTypes.object,
    driveUrl: PropTypes.string,
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        question: PropTypes.string,
        answer: PropTypes.string,
      })
    ),
    termsAndConditions: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
};

export default StaysPgAdditional;
