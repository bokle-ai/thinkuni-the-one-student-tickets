import { useState, useEffect } from "react";
// import ImageUpload from "../ImageUpload";
import ImageUploadSection from "../common/ImageUploadSection";
import PropTypes from "prop-types";

function CareersOverview({ data, setData, handleTabChange }) {
  const [skills, setSkills] = useState(data.requiredSkills || [""]);

  const handleSkillChange = (index, value) => {
    const updatedSkills = skills.map((skill, i) =>
      i === index ? value : skill
    );
    setSkills(updatedSkills);
  };

  const addSkill = () => {
    setSkills([...skills, ""]);
  };

  const [jobOverview, setJobOverview] = useState(
    data.jobOverview.length
      ? data.jobOverview
      : [
          { label: "Job Title", value: "" },
          { label: "Experience", value: "" },
          { label: "Location", value: "" },
          { label: "Position", value: "intern" },
          { label: "Industry", value: "" },
          { label: "Qualification", value: "" },
        ]
  );

  const addJobOverview = () => {
    setJobOverview([...jobOverview, { label: "", value: "" }]);
  };

  const handleJobOverviewChange = (index, field, value) => {
    const updatedJobOverview = jobOverview.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    setJobOverview(updatedJobOverview);
  };

  const removeJobOverview = (index) => {
    const updatedJobOverview = jobOverview.filter((_, i) => i !== index);
    setJobOverview(updatedJobOverview);
  };

  const [imageData, setImageData] = useState({
    featuredImage: data.featuredImage || null,
    productCardImage: data.productCardImage || null,
  });

  useEffect(() => {
    if (data) {
      setImageData((prevData) => ({
        featuredImage: data.featuredImage || prevData.featuredImage,
        productCardImage: data.productCardImage || prevData.productCardImage,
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
      requiredSkills: skills,
      featuredImage: imageData.featuredImage,
      productCardImage: imageData.productCardImage,
      jobOverview: jobOverview,
    };
    setData(formData);

    handleTabChange("additional"); // Change to the next tab
  };

  return (
    <div className="w-full py-8 px-16 flex flex-col gap-6">
      {/* Required Skills or Experienced */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="skills" className="form-label">
          Required Skills or Experienced
        </label>
        {skills.map((skill, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-lg">•</span>
            <input
              type="text"
              value={skill}
              onChange={(e) => handleSkillChange(index, e.target.value)}
              className="form-control"
            />
          </div>
        ))}
        <button
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
          onClick={addSkill}
        >
          Add Skill
        </button>
      </div>
      {/* Career Images */}
      <div
        id="Career-images"
        className="w-full py-8 px-16 flex flex-col gap-6 mt-12"
      >
        <div className="flex flex-col gap-4">
          <ImageUploadSection
            title="Upload Career Images"
            type="featuredImage"
            description="Upload multiple images for the career section."
            required={true}
            imageData={imageData}
            handleFileChange={handleFileChange}
            removeImage={removeImage}
            multiple={false}
          />
        </div>
        <div className="flex flex-col gap-4">
          <ImageUploadSection
            title="Upload Feature Image for Product Card"
            type="productCardImage"
            description="Upload multiple images for the career section."
            required={true}
            imageData={imageData}
            handleFileChange={handleFileChange}
            removeImage={removeImage}
            multiple={false}
          />
        </div>
      </div>

      {/* Job Overview */}
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="jobOverview" className="form-label">
          Job Overview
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
            {jobOverview.map((overview, index) => (
              <tr key={index}>
                <td className="border px-4 py-2">
                  <input
                    type="text"
                    value={overview.label}
                    onChange={(e) =>
                      handleJobOverviewChange(index, "label", e.target.value)
                    }
                    className="form-control"
                  />
                </td>
                <td className="border px-4 py-2">
                  {overview.label === "Position" ? (
                    <select
                      value={overview.value}
                      onChange={(e) =>
                        handleJobOverviewChange(index, "value", e.target.value)
                      }
                      className="form-control"
                    >
                      <option value="intern">Intern</option>
                      <option value="freelance">Freelance</option>
                      <option value="parttime">Part-time</option>
                      <option value="trainee">Trainee</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={overview.value}
                      onChange={(e) =>
                        handleJobOverviewChange(index, "value", e.target.value)
                      }
                      className="form-control"
                    />
                  )}
                </td>
                <td className="border px-4 py-2">
                  <button
                    className="text-red-500"
                    onClick={() => removeJobOverview(index)}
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
          onClick={addJobOverview}
        >
          Add JobOverview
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

CareersOverview.propTypes = {
  data: PropTypes.shape({
    requiredSkills: PropTypes.arrayOf(PropTypes.string),
    featuredImage: PropTypes.object,
    productCardImage: PropTypes.object,
    jobOverview: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        value: PropTypes.string,
      })
    ),
  }),
  setData: PropTypes.func.isRequired,
  handleTabChange: PropTypes.func.isRequired,
};

export default CareersOverview;
