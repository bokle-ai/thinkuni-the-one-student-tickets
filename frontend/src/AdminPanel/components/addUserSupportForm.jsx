import { useState, useRef, useEffect } from "react";
import { TbTriangleInverted } from "react-icons/tb";

const AddUserSupportForm = () => {
  // State for form data
  const [formData, setFormData] = useState({
    email: "",
    phoneNumber: "",
    UserSupportType: "",
    subject: "",
    description: "",
    attachments: [],
    ticketStatus: "",
    assignedTo: [],
  });

  // State for dropdowns
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = {
    assignedTo: useRef(null),
  };

  // Static data for dropdowns
  const UserSupport_TYPES = ["info", "grievance", "support", "review"];
  const TICKET_STATUSES = ["open", "on process", "resolved"];
  const ADMIN_USERS = [
    { id: 1, name: "Admin User 1" },
    { id: 2, name: "Admin User 2" },
    { id: 3, name: "Admin User 3" },
  ];

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle multi-select dropdown changes
  const handleOptionChange = (key, option) => {
    setFormData((prev) => {
      const current = prev[key];
      const exists = current.includes(option.id);
      const updated = exists
        ? current.filter((item) => item !== option.id)
        : [...current, option.id];
      return { ...prev, [key]: updated };
    });
  };

  // Toggle dropdown visibility
  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  // Handle click outside to close dropdown
  const handleClickOutside = (e) => {
    if (
      openDropdown &&
      dropdownRefs[openDropdown] &&
      !dropdownRefs[openDropdown].current.contains(e.target)
    ) {
      setOpenDropdown(null);
    }
  };

  // Cleanup event listener on unmount
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  // Render multi-select dropdown
  const renderMultiSelectDropdown = (key, label, options) => (
    <div className="relative w-full" ref={dropdownRefs[key]}>
      <label className="block font-medium text-gray-700">{label}</label>
      <button
        type="button"
        onClick={() => toggleDropdown(key)}
        className="mt-1 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none hover:border-orange-500 flex justify-between items-center"
      >
        {formData[key].length
          ? formData[key]
              .map((id) => options.find((user) => user.id === id)?.name)
              .join(", ")
          : `Select ${label}`}
        <TbTriangleInverted className="w-3 h-3" />
      </button>
      {openDropdown === key && (
        <div className="absolute left-0 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-h-60 overflow-auto z-50">
          <ul>
            {options.map((option) => (
              <li key={option.id}>
                <label className="flex items-center space-x-2 p-2 hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData[key].includes(option.id)}
                    onChange={() => handleOptionChange(key, option)}
                  />
                  {option.name}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <form className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <label className="block font-medium text-gray-700">Phone Number</label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

         
          <div>
            <label className="block font-medium text-gray-700">User Support Type</label>
            <select
              name="User SupportType"
              value={formData.UserSupportType}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-11"
            >
              <option value="">Select User Support Type</option>
              {UserSupport_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

        
          <div>
            <label className="block font-medium text-gray-700">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          
          <div>
            <label className="block font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-24 resize-none"
            />
          </div>

       
          <div>
  <label className="block font-medium text-gray-700">Attachments</label>
  <label
    htmlFor="attachments"
    className="mt-1 flex items-center justify-center border-2 border-dashed border-gray-300 rounded px-3 py-4 text-sm text-gray-500 cursor-pointer hover:border-orange-500"
  >

    Upload Attachments
    <input
      id="attachments"
      type="file"
      multiple
      className="hidden"
      onChange={(e) => {
        const files = Array.from(e.target.files);
        setFormData((prev) => ({
          ...prev,
          attachments: files.map((file) => file.name),
        }));
      }}
    />
  </label>
  {formData.attachments.length > 0 && (
    <div className="mt-2 space-y-1">
      {formData.attachments.map((fileName, index) => (
        <p key={index} className="text-sm text-gray-600">
          Uploaded: {fileName}
        </p>
      ))}
    </div>
  )}
</div>

        
          <div>
            <label className="block font-medium text-gray-700">Ticket Status</label>
            <select
              name="ticketStatus"
              value={formData.ticketStatus}
              onChange={handleInputChange}
              className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-11"
            >
              <option value="">Select Status</option>
              {TICKET_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {renderMultiSelectDropdown("assignedTo", "Assigned To", ADMIN_USERS)}
        </div>

    
        <div className="mt-6 text-right">
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
          >
            Submit UserSupport
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddUserSupportForm;