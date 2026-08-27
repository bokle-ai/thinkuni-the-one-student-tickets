import { useState } from "react";
import PropTypes from "prop-types";

function ProductAdditionalDetails({ data, setData }) {
  const [faqs, setFaqs] = useState(data.faqs || []);
  const [showForm, setShowForm] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [organizerPoints, setOrganizerPoints] = useState(
    data.termsAndConditions || []
  );
  const [aboutVendor, setAboutVendor] = useState(data.aboutVendor || "");

  const addFAQ = () => {
    if (question.trim() && answer.trim()) {
      setFaqs([...faqs, { question: question.trim(), answer: answer.trim() }]);
      setQuestion("");
      setAnswer("");
      setShowForm(false); // Hide form after adding
    }
  };

  const removeFAQ = (index) => {
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  const handleOrganizerChange = (index, value) => {
    const updatedPoints = organizerPoints.map((point, i) =>
      i === index ? value : point
    );
    setOrganizerPoints(updatedPoints);
  };

  const addOrganizerPoint = () => {
    setOrganizerPoints([...organizerPoints, ""]);
  };

  const handleSubmit = () => {
    setData({
      ...data,
      faqs,
      termsAndConditions: organizerPoints,
      aboutVendor,
    });
    // Add any additional logic for submission here
  };

  return (
    <div
      id="entertainment-additional-details"
      className="w-full py-8 px-16 flex flex-col gap-6"
    >
      {/* Terms and Conditions */}
      <div className="w-full flex flex-col gap-4">
        <label htmlFor="termsAndConditions" className="form-label">
          Terms and Conditions
        </label>
        {organizerPoints.map((point, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-lg">•</span>
            <input
              type="text"
              value={point}
              onChange={(e) => handleOrganizerChange(index, e.target.value)}
              className="form-control"
            />
          </div>
        ))}
        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={addOrganizerPoint}
        >
          Add Bullet Point
        </button>
      </div>

      {/* FAQ Section */}
      <h4>FAQ</h4>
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

      {!showForm && (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={() => setShowForm(true)}
        >
          Add FAQ
        </button>
      )}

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

      {/* About Vendor */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="aboutVendor" className="form-label">
          About Vendor
        </label>
        <textarea
          name="aboutVendor"
          id="aboutVendor"
          className="form-control"
          rows={5}
          value={aboutVendor}
          onChange={(e) => setAboutVendor(e.target.value)}
        ></textarea>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save
        </button>
      </div>
    </div>
  );
}

ProductAdditionalDetails.propTypes = {
  data: PropTypes.shape({
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        question: PropTypes.string.isRequired,
        answer: PropTypes.string.isRequired,
      })
    ),
    termsAndConditions: PropTypes.arrayOf(PropTypes.string),
    aboutVendor: PropTypes.string,
  }).isRequired,
  setData: PropTypes.func.isRequired,
};

export default ProductAdditionalDetails;
