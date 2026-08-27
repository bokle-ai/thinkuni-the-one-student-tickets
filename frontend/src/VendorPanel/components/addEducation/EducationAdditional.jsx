import { useState } from "react";
import PropTypes from "prop-types";

function EducationAdditional({ data, setData }) {
  const [localData, setLocalData] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const addGuideline = () => {
    const updatedGuidelines = [
      ...localData.guidelines,
      { label: "", value: "" },
    ];
    setLocalData({ ...localData, guidelines: updatedGuidelines });
  };

  const handleGuidelineChange = (index, field, value) => {
    const updatedGuidelines = localData.guidelines.map((guideline, i) =>
      i === index ? { ...guideline, [field]: value } : guideline
    );
    setLocalData({ ...localData, guidelines: updatedGuidelines });
  };

  const removeGuideline = (index) => {
    const updatedGuidelines = localData.guidelines.filter(
      (_, i) => i !== index
    );
    setLocalData({ ...localData, guidelines: updatedGuidelines });
  };

  const addFAQ = () => {
    if (question.trim() && answer.trim()) {
      const updatedFaqs = [
        ...localData.faqs,
        { question: question.trim(), answer: answer.trim() },
      ];
      setLocalData({ ...localData, faqs: updatedFaqs });
      setQuestion("");
      setAnswer("");
      setShowForm(false); // Hide form after adding
    }
  };

  const removeFAQ = (index) => {
    const updatedFaqs = localData.faqs.filter((_, i) => i !== index);
    setLocalData({ ...localData, faqs: updatedFaqs });
  };

  const handleTermsChange = (e) => {
    setLocalData({ ...localData, termsAndConditions: e.target.value });
  };

  const handleSubmit = () => {
    setData(localData);
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      {/* Course Guidelines */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="notableMentions" className="form-label">
          Course Guidelines
        </label>
        <table className="table-auto w-full">
          <thead>
            <tr>
              <th className="px-4 py-2">Label</th>
              <th className="px-4 py-2">Value</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {localData.guidelines.map((guideline, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={guideline.label}
                    onChange={(e) =>
                      handleGuidelineChange(index, "label", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={guideline.value}
                    onChange={(e) =>
                      handleGuidelineChange(index, "value", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <button
                    className="text-red-500"
                    onClick={() => removeGuideline(index)}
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
          onClick={addGuideline}
        >
          Add Guideline
        </button>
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
          value={localData.termsAndConditions}
          onChange={handleTermsChange}
        ></textarea>
      </div>

      <h4>FAQ</h4>

      {/* Render FAQs */}
      {localData.faqs.length > 0 && (
        <div className="mt-4">
          {localData.faqs.map((faq, index) => (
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

EducationAdditional.propTypes = {
  data: PropTypes.shape({
    guidelines: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        value: PropTypes.string,
      })
    ),
    termsAndConditions: PropTypes.string,
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        question: PropTypes.string,
        answer: PropTypes.string,
      })
    ),
  }).isRequired,
  setData: PropTypes.func.isRequired,
};

export default EducationAdditional;
