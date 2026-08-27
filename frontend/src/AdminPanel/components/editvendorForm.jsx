import { useState, useRef, useEffect } from "react";
import { TbTriangleInverted } from "react-icons/tb";

const EditVendorForm = () => {
  const [data, setData] = useState({
    roles: [],
    permissions: [],
    rolesCategoryOpen: null,
    permissionsCategoryOpen: null,
  });

  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = {
    roles: useRef(null),
    permissions: useRef(null),
  };

  const rolesData = {
    User: ["Editor", "Viewer", "Approver"],
  };

  const permissionsData = {
    General: ["Read", "Write"],
    Advanced: ["Manage Users", "Delete Records", "Export Data"],
  };

  const handleOptionChange = (key, category, option) => {
    const current = data[key];
    const exists = current.includes(option);
    const updated = exists
      ? current.filter((item) => item !== option)
      : [...current, option];

    setData((prev) => ({ ...prev, [key]: updated }));
  };

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const toggleCategory = (key, category) => {
    setData((prev) => ({
      ...prev,
      [`${key}CategoryOpen`]: prev[`${key}CategoryOpen`] === category ? null : category,
    }));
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
  });

  const renderMultiSelectDropdown = (key, label, optionsData) => (
    <div className="relative w-full" ref={dropdownRefs[key]}>
      <label className="block font-medium text-gray-700">{label}</label>
      <button
        type="button"
        onClick={() => toggleDropdown(key)}
        className="mt-1 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none hover:border-orange-500"
      >
        {data[key].length ? data[key].join(", ") : `Select ${label}`}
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
              {data[`${key}CategoryOpen`] === category && (
                <ul className="pl-4">
                  {options.map((option) => (
                    <li key={option}>
                      <label className="flex items-center space-x-2 p-2 hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={data[key].includes(option)}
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
    <>
      <h2 className="text-2xl font-semibold mb-6">Edit Vendor</h2>
      <form className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-gray-700">Name</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Company Name</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Email</label>
              <input type="email" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Phone</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Category</label>
              <select className="mt-1 w-full border border-gray-300 rounded px-3 py-2">
                <option>Education</option>
                <option>Logistics</option>
                <option>Technology</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700">Address</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">View Aadhaar</label>
              <button className="mt-1 px-4 py-2 text-orange-500 underline hover:text-orange-600">
                View Aadhaar
              </button>
            </div>
            <div>
              <label className="block font-medium text-gray-700">View PAN Card</label>
              <button className="mt-1 px-4 py-2 text-orange-500 underline hover:text-orange-600">
                View PAN
              </button>
            </div>
            <div>
              <label className="block font-medium text-gray-700">Bank Account Number</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">IFSC Code</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Bank Account Name</label>
              <input type="text" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Account Status</label>
              <select className="mt-1 w-full border border-gray-300 rounded px-3 py-2">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700">Account Approval</label>
              <div className="flex space-x-4 mt-2">
                <label className="flex items-center">
                  <input type="radio" name="approval" className="mr-2" />
                  Yes
                </label>
                <label className="flex items-center">
                  <input type="radio" name="approval" className="mr-2" />
                  No
                </label>
              </div>
            </div>
            <div>
              <label className="block font-medium text-gray-700">Account Type</label>
              <select className="mt-1 w-full border border-gray-300 rounded px-3 py-2">
                <option>Basic</option>
                <option>Advanced</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-gray-700">Created At</label>
              <input
                type="text"
                disabled
                className="mt-1 w-full bg-gray-100 border border-gray-300 rounded px-3 py-2 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Agreement</label>
              <button className="mt-1 px-4 py-2 text-orange-500 underline hover:text-orange-600">
                View Agreement
              </button>
            </div>

            {/* Roles Dropdown */}
            {renderMultiSelectDropdown("roles", "Roles", rolesData)}

            {/* Permissions Dropdown */}
            {renderMultiSelectDropdown("permissions", "Permissions", permissionsData)}

            <div>
              <label className="block font-medium text-gray-700">Next Billing Date</label>
              <input
                type="date"
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="mt-6 text-right">
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default EditVendorForm;
