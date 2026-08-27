import { useState,useEffect } from "react";
import { Snackbar, Alert } from '@mui/material';
import { FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

function EntertainmentAdditional({data,setData}) {
  const [errors, setErrors] = useState({});
  const [success,setSuccess]=useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  //additional details tempstate
  const [faqs, setFaqs] = useState(data.faq);
  const [termsAndConditions, setTermsAndConditions] = useState(data.termsAndConditions);
  const [guidelines, setGuidelines] = useState(data.rules);
  const [languages ,setLanguages] = useState(data.languages); 

  useEffect(() => {
    setData({
      ...data,
      languages : languages,
      termsAndConditions : termsAndConditions,
      faq: faqs,
      rules : guidelines,
    });
  }, [termsAndConditions, faqs, guidelines,languages]);




  const validate = () => {
    const errors = {};
    if(data.isOpenEvent == null){
      errors.openEvent = 'Please select Event applicable to';
    }
    if(languages.length == 0){
      errors.languages = 'Please select languages';
    }

    if(faqs.length == 0){
      errors.faqs = 'Please add FAQs';
    }
    if(termsAndConditions.length == 0){
      errors.termsAndConditions = 'Please add Terms and Conditions';
    }
    const filledGuidelines = guidelines.filter(guideline => guideline.value.trim() !== "").length;

    if (filledGuidelines < 2) {
        errors.guidelines = 'Please add at least two guidelines';
    }

    setErrors(errors);

    if(Object.keys(errors).length === 0) return true;
   
  };

  const DynamicSnackbar = ({ errors, setErrors }) => {
    return Object.entries(errors).map(([key, message]) => (
      message && (
        <Snackbar
          key={key}
          open={Boolean(message)}
          autoHideDuration={4000}
          onClose={() => setErrors({ ...errors, [key]: '' })}
        >
          <Alert
            onClose={() => setErrors({ ...errors, [key]: '' })}
            severity="error"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      )
    ));
  };


  const addLanguage = () => {
    if (inputValue.trim() && !languages.includes(inputValue.trim())) {
      setLanguages([...languages, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeLanguage = (lang) => {
    setLanguages(languages.filter((l) => l !== lang));
  };


  const addFAQ = () => {
    if (question.trim() && answer.trim()) {
      setFaqs([...faqs, { question: question.trim(), answer: answer.trim() }]);
      setQuestion("");
      setAnswer("");
      setShowForm(false); 
    }
  };

  const removeFAQ = (index) => {
    setFaqs(faqs.filter((_, i) => i !== index));
  };


  const handleTermsChange = (index, value) => {
    const updatedPoints = termsAndConditions.map((point, i) =>
      i === index ? value : point
    );
    setTermsAndConditions(updatedPoints);
  };

  const addTermsPoints = () => {
    setTermsAndConditions([...termsAndConditions, ""]);
  };

  const addGuidelines = () => {
    setGuidelines([...guidelines, { label: "", value: "" }]);
  };

  const handleGuidelinesChange = (index, field, value) => {
    const updatedGuidelines = guidelines.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setGuidelines(updatedGuidelines);
  };

  const removeGuidelines = (index) => {
    const updatedGuidelines = guidelines.filter(
      (variant, i) => i !== index
    );
    setGuidelines(updatedGuidelines);
  };




  const handleSubmit = () => {
    if(validate()){
      setData({
        ...data,
        termsAndConditions: termsAndConditions,
        faq:faqs,
        rules : guidelines,
      });
      setSuccess(true);
    };
  };  


  return (
    <div
      id="entertainment-additional-details"
      className="w-full py-8 px-16 flex flex-col gap-6"
    >
      <DynamicSnackbar errors={errors} setErrors={setErrors} />
      {
        success && (
          <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
            <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
              Data Sved Successfully
            </Alert>
          </Snackbar>
        )
      }
    <div className="form-group">
      <label htmlFor="eventLanguages" className="form-label w-1/2">
        Event Languages <span className="text-red-500">*</span>
      </label>
      <div className="flex flex-wrap gap-2 mt-2">
        {languages.map((lang, index) => (
          <span
            key={index}
            className="bg-blue-500 text-white px-3 py-1 rounded-full flex items-center"
          >
            {lang}
            <button
              className="ml-2 text-white hover:text-gray-200"
              onClick={() => removeLanguage(lang)}
            >
              ✕
            </button>
          </span>
        ))}
      </div>

      <div className="flex items-center w-1/2 mt-2">
        <input
          type="text"
          id="eventLanguages"
          placeholder="Add Language"
          className="form-control w-full border rounded px-2 py-1"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addLanguage()}
        />
        <button
          className="ml-2 bg-blue-500 text-white px-3 py-1 rounded"
          onClick={addLanguage}
        >
          Add
        </button>
      </div>
    </div>

      <div className="flex gap-12 mt-12">
        <label className="form-label">Event Applicable To <span className="text-red-500">*</span></label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="openToAll"
              name="openTo"
              className="form-checkbox"
              checked={data.isOpenEvent===true}
              onChange={() => setData({
                ...data,
                isOpenEvent:true,
              }
              )}
            />
            <label htmlFor="openToAll" className="form-label ml-2">
              Open To All
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="openToCollege"
              name="openTo"
              className="form-checkbox"
              checked={data.isOpenEvent===false}
              onChange={() => setData({
                ...data,
                isOpenEvent:false,
              }
            )}

            />
            <label htmlFor="openToCollege" className="form-label ml-2">
              Only To College Students
            </label>
          </div>
        </div>
      </div>

      {/* Offer Details General Profiles */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="offerDetails" className="form-label">
          Event Guidelines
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
            {guidelines.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.label}
                    onChange={(e) =>
                      handleGuidelinesChange(index, "label", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.value}
                    onChange={(e) =>
                      handleGuidelinesChange(index, "value", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                
                <td className="border px-4 py-2 text-red-500">
                  {index >= 5 ? (
                    <button
                      onClick={() => removeGuidelines(index)}
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="text-red-500 ml-7 text-md font-bold"> *</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={addGuidelines}
        >
          Add New Guideline
        </button>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="termsAndConditions" className="form-label">
          Terms And Conditions <span className="text-red-500">*</span>
        </label>
        {termsAndConditions.map((point, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-lg">•</span>
            <input
              type="text"
              value={point}
              onChange={(e) => handleTermsChange(index, e.target.value)}
              className="form-control"
            />
          </div>
        ))}
        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={addTermsPoints}
        >
          Add New
        </button>
      </div>

      <h4>FAQ <span className="text-red-500">*</span></h4>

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
          <div className="flex flex-row gap-3 mt-3">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded shadow-sm"
              onClick={addFAQ}
            >
              <FaCheck/>
            </button>
            <button
              className="ml-2 bg-red-500 text-white px-3 py-1 rounded shadow-sm"
              onClick={() => setShowForm(false)}
            >
              <IoClose />
            </button>
          </div>
        </div>
      )}

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="aboutOrganizer" className="form-label">
          About Organizer
        </label>
        <textarea
          name="aboutOrganizer"
          id="aboutOrganizer"
          className="form-control"
          value={data.aboutOrganizer}
          onChange={(e) => setData({ ...data, aboutOrganizer: e.target.value })}
          rows={5}
        ></textarea>
      </div>

      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="eventStatus" className="form-label">
          Event Status 
        </label>
        <select
          name="eventStatus"
          id="eventStatus"
          className="form-control appearance-none w-full bg-white border border-gray-300 rounded-md py-2 px-3 pr-10 focus:outline-none"
          value={data.eventStatus}
          onChange={(e) => setData({ ...data, eventStatus: e.target.value })}
        >
          <option value="Accepting">Accepting</option>
          <option value="Filling Fast">Filling Fast</option>
          <option value="Closed">Closed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        
      </div>

      <button className="primary-button mt-12 w-max ml-auto" onClick={handleSubmit}>
        Save And Continue
      </button>
    </div>
  );
}

export default EntertainmentAdditional;




