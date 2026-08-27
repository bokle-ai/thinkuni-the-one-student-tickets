import { useState, useEffect } from "react";
import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";

function CounsellingInstructor({ data, setData, handleTabChange }) {
  const handleInputChange = (field, value) => {
    setData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const addVariant = () => {
    setData((prevData) => ({
      ...prevData,
      notableMentions: [...prevData.notableMentions, { label: "", value: "" }],
    }));
  };

  const handleVariantChange = (index, field, value) => {
    const updatedNotableMentions = data.notableMentions.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setData((prevData) => ({
      ...prevData,
      notableMentions: updatedNotableMentions,
    }));
  };

  const removeVariant = (index) => {
    const updatedNotableMentions = data.notableMentions.filter(
      (_, i) => i !== index
    );
    setData((prevData) => ({
      ...prevData,
      notableMentions: updatedNotableMentions,
    }));
  };

  const addCounsellingContent = (title, description) => {
    if (title.trim() && description.trim()) {
      setData((prevData) => ({
        ...prevData,
        counsellingContents: [
          ...prevData.counsellingContents,
          { title: title.trim(), description: description.trim() },
        ],
      }));
    }
  };

  const removeCounsellingContent = (index) => {
    const updatedCounsellingContents = data.counsellingContents.filter(
      (_, i) => i !== index
    );
    setData((prevData) => ({
      ...prevData,
      counsellingContents: updatedCounsellingContents,
    }));
  };

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [imageData, setImageData] = useState({
    instructorImage: data.instructorImage || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        instructorImage: data.instructorImage || prevData.instructorImage,
      }));
    }
  }, [data]);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageData((prev) => ({
      ...prev,
      [type]: files[0],
    }));
  };

  const removeImage = (type) => {
    setImageData((prev) => ({
      ...prev,
      [type]: null,
    }));
  };

  const handleSubmit = () => {
    const formData = {
      ...data,
      instructorImage: imageData.instructorImage,
    };
    setData(formData);

    handleTabChange("image"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      <h4 className="mt-12">About the Instructor (Optional)</h4>
      <div className="form-group">
        <input
          type="text"
          id="instrutorName"
          placeholder="Instructor Name"
          className="form-control"
          value={data.instructorName}
          onChange={(e) => handleInputChange("instructorName", e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-4">
        <ImageUploadSection
          title="Upload Instructor Image"
          type="InstructorImage"
          description="Upload Instructor image for the product."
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
          id="instrutorDesignation"
          placeholder="Instructor Designation"
          className="form-control"
          value={data.instructorDesignation}
          onChange={(e) =>
            handleInputChange("instructorDesignation", e.target.value)
          }
        />
      </div>
      <div className="w-full flex flex-col gap-4">
        <label htmlFor="aboutProfile" className="form-label">
          About Profile
        </label>
        <textarea
          name="aboutProfile"
          id="aboutProfile"
          className="form-control"
          rows={5}
          value={data.aboutProfile}
          onChange={(e) => handleInputChange("aboutProfile", e.target.value)}
        ></textarea>
      </div>

      {/* Notable Mentions */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="notalbleMentions" className="form-label">
          Notable Mentions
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
            {data.notableMentions.map((variant, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.label}
                    onChange={(e) =>
                      handleVariantChange(index, "label", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={variant.value}
                    onChange={(e) =>
                      handleVariantChange(index, "value", e.target.value)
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
          Add Value
        </button>
      </div>

      <h4 className="mt-12">Counselling Content</h4>

      {/* Render Counselling Content */}
      {data.counsellingContents.length > 0 && (
        <div className="mt-4">
          {data.counsellingContents.map((counsellingContent, index) => (
            <div
              key={index}
              className="border p-3 rounded mt-2 flex justify-between"
            >
              <div>
                <p className="font-bold">{counsellingContent.title}</p>
                <p>{counsellingContent.description}</p>
              </div>
              <button
                className="text-red-500"
                onClick={() => removeCounsellingContent(index)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Counselling Content */}
      <div className="mt-3 p-4 border rounded">
        <input
          type="text"
          placeholder="Enter title"
          className="form-control border rounded px-2 py-1 w-full mb-2"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter description"
          className="form-control border rounded px-2 py-1 w-full mb-2"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <div className="flex">
          <button
            className="bg-green-500 text-white px-3 py-1 rounded"
            onClick={() => {
              addCounsellingContent(newTitle, newDescription);
              setNewTitle("");
              setNewDescription("");
            }}
          >
            Add
          </button>
        </div>
      </div>
      <div className="mt-12 flex justify-end">
        <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
          Save And Continue
        </button>
      </div>
    </div>
  );
}

CounsellingInstructor.propTypes = {
  data: PropTypes.shape({
    instructorName: PropTypes.string,
    instructorImage: PropTypes.object,
    instructorDesignation: PropTypes.string,
    aboutProfile: PropTypes.string,
    notableMentions: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        value: PropTypes.string,
      })
    ),
    counsellingContents: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        description: PropTypes.string,
      })
    ),
  }),
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CounsellingInstructor;
