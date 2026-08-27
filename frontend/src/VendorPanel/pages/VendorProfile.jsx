import Header from "../components/Header";
import SideBar from "../components/SideBar";
import Container from "../components/Container";
import { useState } from "react";
import ProfileGeneral from "../components/profileSettings/ProfileGeneral";
import ProfileDetails from "../components/profileSettings/ProfileDetails";
import ProfileSubscription from "../components/profileSettings/ProfileSubscription";
import ChangePassword from "../../UserPanel/components/changePassword";

function VendorProfile() {
  const [activeTab, setActiveTab] = useState("general");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex">
      <SideBar />
      <div className="bg-gray-100 w-full min-h-screen">
        <Header />
        <Container>
          <div className="flex justify-start items-center">
            <h2 className="text-2xl font-semibold mb-4">Profile</h2>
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
              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "details" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                }`}
                onClick={() => handleTabChange("details")}
              >
                Account Details
              </li>
              <li
                className={`p-2 rounded cursor-pointer ${
                  activeTab === "subscription"
                    ? "text-[#425A8B] bg-[#425A8B33]"
                    : ""
                }`}
                onClick={() => handleTabChange("subscription")}
              >
                Subscription
              </li>
            </ul>

            <div className="w-full">
              {activeTab === "general" && <ProfileGeneral />}
              {activeTab === "details" && <ProfileDetails />}
              {activeTab === "subscription" && <ProfileSubscription />}
            </div>
          </div>
          <ChangePassword />
        </Container>
      </div>
    </div>
  );
}

export default VendorProfile;
