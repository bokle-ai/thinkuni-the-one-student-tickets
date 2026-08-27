import Header from "../../components/Header";
import SideBar from "../../components/SideBar";
import Container from "../../components/Container";
import { useState } from "react";
import CounsellingGeneral from "../../components/addCounselling/CounsellingGeneral";
import Modal from "react-modal";

Modal.setAppElement("#root");

function EditCounselling() {
  const [activeTab, setActiveTab] = useState("general");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const handlePublish = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirmYes = () => {
    setIsConfirmOpen(false);
    setIsSuccessOpen(true);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold mb-4">Edit Education</h2>
            <div className="flex items-center gap-12">
              <button className="primary-button">Save to Draft</button>
              <button
                className="primary-button bg-[#FE9800]"
                onClick={handlePublish}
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
                General
              </li>
            </ul>

            <div className="w-full">
              {activeTab === "general" && <CounsellingGeneral />}
            </div>
          </div>
        </Container>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isConfirmOpen}
        onRequestClose={() => setIsConfirmOpen(false)}
        className="fixed inset-0 flex items-center justify-center bg-white p-8 rounded-lg shadow-lg max-w-sm m-auto h-64"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-lg font-bold">Are you sure you want to submit?</h2>
        <div className="flex gap-4 mt-4">
          <button className="primary-button" onClick={handleConfirmYes}>
            Yes
          </button>
          <button
            className="secondary-button"
            onClick={() => setIsConfirmOpen(false)}
          >
            No
          </button>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={isSuccessOpen}
        onRequestClose={() => setIsSuccessOpen(false)}
        className="fixed inset-0 flex items-center justify-center bg-white p-8 rounded-lg shadow-lg max-w-sm m-auto h-64"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h2 className="text-lg font-bold">Successfully Submitted!</h2>
        <button
          className="primary-button mt-4"
          onClick={() => setIsSuccessOpen(false)}
        >
          Close
        </button>
      </Modal>
    </div>
  );
}

export default EditCounselling;
