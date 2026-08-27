import Header from "../../components/Header";
import SideBar from "../../components/SideBar";
import Container from "../../components/Container";
import { useState } from "react";
import EducationGeneral from "../../components/addEducation/EducationGeneral";
import EducationOffer from "../../components/addEducation/EducationOffer";
import EducationInstructor from "../../components/addEducation/EducationInstructor";
import EducationImage from "../../components/addEducation/EducationImage";
import EducationAdditional from "../../components/addEducation/EducationAdditional";
import PropTypes from "prop-types";

function AddEducation() {
  const [activeTab, setActiveTab] = useState("general");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const [data, setData] = useState({
    // Step 1

    courseTitle: "",
    courseId: "",
    courseTag: "",
    courseType: "",
    educationAddress: "",
    latitude: "",
    longitude: "",
    intakesAvailable: "",
    courseDescription: "",
    requirements: "",

    // Step 2
    actualPrice: 0,
    studentOffer: 10,
    studentPrice: 0,
    regularOffer: 0,
    regularPrice: 0,

    // Step 3
    instructorName: "",
    instructorImage: null,
    instructorDesignation: "",
    aboutProfile: "",
    notableMentions: [
      { label: "LinkedIn", value: "" },
      { label: "Awards", value: "" },
      { label: "GitHub", value: "" },
    ],
    courseContents: [],

    // Step 4
    featuredImage: null,
    productCardImage: null,
    driveUrl: null,

    // Step 5
    guidelines: [
      { label: "Offline/Online", value: "" },
      { label: "Language", value: "" },
      { label: "Includes Certificate", value: "" },
      { label: "Hours of Learning", value: "" },
    ],
    termsAndConditions: "",
    faqs: [],
  });

  // Modal Confirmation

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionType, setActionType] = useState("");

  const handleOpenModal = (action) => {
    setActionType(action);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    console.log(`${actionType} confirmed`);
    console.log("Data:", data);
    setIsModalOpen(false);
    setIsSuccessModalOpen(true, actionType);
  };

  function ConfirmationModal({ isOpen, onClose, onConfirm, action }) {
    ConfirmationModal.propTypes = {
      isOpen: PropTypes.bool.isRequired,
      onClose: PropTypes.func.isRequired,
      onConfirm: PropTypes.func.isRequired,
      action: PropTypes.string.isRequired,
    };
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-lg font-semibold">
            Are you sure you want to {action}?
          </p>
          <div className="flex justify-end gap-4 mt-4">
            <button className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button className="primary-button" onClick={onConfirm}>
              Yes, {action}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success Modal

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
  };

  function SuccessModal({ isOpen, onClose, action }) {
    SuccessModal.propTypes = {
      isOpen: PropTypes.bool.isRequired,
      onClose: PropTypes.func.isRequired,
      action: PropTypes.string.isRequired,
    };
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-lg font-semibold">
            {action === "Publish"
              ? "The details have been submitted for review please wait for admin approval"
              : "Saved to Draft"}
          </p>
          <div className="flex justify-end gap-4 mt-4">
            <button className="primary-button" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="flex justify-end items-center">
            {/* <h2 className="text-2xl font-semibold mb-4">Add Education</h2> */}

            <div className="flex items-center gap-12">
              <button
                className="primary-button"
                onClick={() => handleOpenModal("Save to Draft")}
              >
                Save to Draft
              </button>
              <button
                className="primary-button"
                onClick={() => handleOpenModal("Publish")}
              >
                Publish
              </button>
            </div>
          </div>
          <div className="p-4 rounded bg-white shadow-lg border border-gray-200 mt-12 flex gap-6">
            <ul className="border-r border-r-gray-200 p-4 pl-0 flex flex-col gap-3 w-1/4">
              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "general" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                }`}
                onClick={() => handleTabChange("general")}
              >
                Step 1
              </li>
              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "offer" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                }`}
                onClick={() => handleTabChange("offer")}
              >
                Step 2
              </li>
              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "instructor"
                    ? "text-[#425A8B] bg-[#425A8B33]"
                    : ""
                }`}
                onClick={() => handleTabChange("instructor")}
              >
                Step 3
              </li>

              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "image" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                }`}
                onClick={() => handleTabChange("image")}
              >
                Step 4
              </li>

              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "additional"
                    ? "text-[#425A8B] bg-[#425A8B33]"
                    : ""
                }`}
                onClick={() => handleTabChange("additional")}
              >
                Step 5
              </li>
            </ul>

            <div className="w-full">
              {activeTab === "general" && (
                <EducationGeneral
                  data={data}
                  setData={setData}
                  handleTabChange={handleTabChange}
                />
              )}
              {activeTab === "offer" && (
                <EducationOffer
                  data={data}
                  setData={setData}
                  handleTabChange={handleTabChange}
                />
              )}
              {activeTab === "instructor" && (
                <EducationInstructor
                  data={data}
                  setData={setData}
                  handleTabChange={handleTabChange}
                />
              )}
              {activeTab === "image" && (
                <EducationImage
                  data={data}
                  setData={setData}
                  handleTabChange={handleTabChange}
                />
              )}
              {activeTab === "additional" && (
                <EducationAdditional
                  data={data}
                  setData={setData}
                  handleTabChange={handleTabChange}
                />
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
        action={actionType}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={handleCloseSuccessModal}
        action={actionType}
      />
    </div>
  );
}

export default AddEducation;
