import { useState } from "react";
import PropTypes from "prop-types";

function FoodAdditional({ data, setData, handleTabChange }) {
  const [showForm, setShowForm] = useState(false);
  const [localFaqs, setLocalFaqs] = useState(data.faqs || []);
  const [localTerms, setLocalTerms] = useState(data.termsAndConditions || "");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const addFAQ = () => {
    if (question.trim() && answer.trim()) {
      const updatedFaqs = [
        ...localFaqs,
        { question: question.trim(), answer: answer.trim() },
      ];
      setLocalFaqs(updatedFaqs);
      setQuestion("");
      setAnswer("");
      setShowForm(false); // Hide form after adding
    }
  };

  const removeFAQ = (index) => {
    const updatedFaqs = localFaqs.filter((_, i) => i !== index);
    setLocalFaqs(updatedFaqs);
  };

  const handleTermsChange = (e) => {
    setLocalTerms(e.target.value);
  };

  const handleSubmit = () => {
    setData({
      ...data,
      faqs: localFaqs,
      termsAndConditions: localTerms,
    });

    handleTabChange("specialOffers"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="termsAndConditions" className="form-label">
          Terms and Conditions
        </label>
        <textarea
          name="termsAndConditions"
          id="termsAndConditions"
          className="form-control"
          rows={5}
          value={localTerms}
          onChange={handleTermsChange}
        ></textarea>
      </div>

      <h4>FAQ</h4>

      {/* Render FAQs */}
      {localFaqs.length > 0 && (
        <div className="mt-4">
          {localFaqs.map((faq, index) => (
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
          Save And Continue
        </button>
      </div>
    </div>
  );
}

FoodAdditional.propTypes = {
  data: PropTypes.shape({
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        question: PropTypes.string.isRequired,
        answer: PropTypes.string.isRequired,
      })
    ).isRequired,
    termsAndConditions: PropTypes.string.isRequired,
  }).isRequired,
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default FoodAdditional;
