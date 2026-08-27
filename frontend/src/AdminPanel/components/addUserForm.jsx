import { useState, useRef, useEffect } from "react";
import { TbTriangleInverted } from "react-icons/tb";
import { FiUploadCloud } from "react-icons/fi";

const AddUserForm = () => {
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    roles: [],
    permissions: [],
    idCard: null,
    isStudent: "No",
    studentAccountValidity: "",
    accountStatus: "",
    createdAt: "",
  });

 
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = {
    roles: useRef(null),
    permissions: useRef(null),
  };


  const ROLES_DATA = {
    General: ["Role1", "Role2", "Role3"],
  };
  const PERMISSIONS_DATA = {
    Basic: ["Permission1", "Permission2"],
    Advanced: ["Permission3", "Permission4"],
  };
  const ACCOUNT_STATUS = ["Status1", "Status2", "Status3"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 
  const handleOptionChange = (key, category, option) => {
    setFormData((prev) => {
      const current = prev[key];
      const exists = current.includes(option);
      const updated = exists
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [key]: updated };
    });
  };


  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };


  const toggleCategory = (key, category) => {
    setFormData((prev) => ({
      ...prev,
      [`${key}CategoryOpen`]:
        prev[`${key}CategoryOpen`] === category ? null : category,
    }));
  };


  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, idCard: file }));
  };

 
  const handleClickOutside = (e) => {
    if (
      openDropdown &&
      dropdownRefs[openDropdown] &&
      !dropdownRefs[openDropdown].current.contains(e.target)
    ) {
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);


  const renderMultiSelectDropdown = (key, label, optionsData) => (
    <div className="relative w-full" ref={dropdownRefs[key]}>
      <label className="block font-medium text-gray-700">{label}</label>
      <button
        type="button"
        onClick={() => toggleDropdown(key)}
        className="mt-1 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none hover:border-orange-500 flex justify-between items-center"
      >
        {formData[key].length ? formData[key].join(", ") : `Select ${label}`}
        <TbTriangleInverted className="w-3 h-3" />
      </button>
      {openDropdown === key && (
        <div className="absolute left-0 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-h-60 overflow-auto z-50">
          {Object.entries(optionsData).map(([category, options]) => (
            <div key={category}>
              <button
                type="button"
                onClick={() => toggleCategory(key, category)}
                className="w-full text-left mt-2 p-2 bg-gray-100 rounded flex justify-between items-center"
              >
                {category} <TbTriangleInverted className="w-3 h-3" />
              </button>
              {formData[`${key}CategoryOpen`] === category && (
                <ul className="pl-4">
                  {options.map((option) => (
                    <li key={option}>
                      <label className="flex items-center space-x-2 p-2 hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData[key].includes(option)}
                          onChange={() => handleOptionChange(key, category, option)}
                        />
                        {option}
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <form className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
     
          <div>
            <label className="block font-medium text-gray-700">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

      
          <div>
            <label className="block font-medium text-gray-700">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

       
          <div>
            <label className="block font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

   
          <div>
            <label className="block font-medium text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>


          {renderMultiSelectDropdown("roles", "Roles", ROLES_DATA)}

      
          {renderMultiSelectDropdown("permissions", "Permissions", PERMISSIONS_DATA)}

   
          <div>
            <label className="block font-medium text-gray-700">ID Card</label>
            <label className="mt-1 flex items-center justify-center border-2 border-dashed border-gray-300 rounded px-3 py-4 text-sm text-gray-500 cursor-pointer hover:border-orange-500">
              <FiUploadCloud className="mr-2" />
              Upload ID Card
              <input
                type="file"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>
            {formData.idCard && (
              <p className="mt-2 text-sm text-gray-600">
                Uploaded: {formData.idCard.name}
              </p>
            )}
          </div>

  
          <div>
            <label className="block font-medium text-gray-700">Is Student</label>
            <div className="flex space-x-4 mt-2 items-center h-14">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="isStudent"
                  value="Yes"
                  checked={formData.isStudent === "Yes"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="isStudent"
                  value="No"
                  checked={formData.isStudent === "No"}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>

          <div>
            <label className="block font-medium text-gray-700">
              Student Account Validity
            </label>
            <input
              type="date"
              name="studentAccountValidity"
              value={formData.studentAccountValidity}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>


          <div>
            <label className="block font-medium text-gray-700">Account Status</label>
            <select
              name="accountStatus"
              value={formData.accountStatus}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-11"
            >
              <option value="">Select Status</option>
              {ACCOUNT_STATUS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>


          <div>
            <label className="block font-medium text-gray-700">Created At</label>
            <input
              type="text"
              name="createdAt"
              value={formData.createdAt}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
        </div>


        <div className="mt-6 text-right">
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
          >
            Add User
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddUserForm;