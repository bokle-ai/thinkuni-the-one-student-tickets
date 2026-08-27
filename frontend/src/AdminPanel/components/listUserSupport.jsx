import { useState, useEffect, useRef } from "react";
import { LuCirclePlus, LuFilter } from "react-icons/lu";
import { Link } from "react-router-dom";
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';

const queries = [
  { UserSupportId: 'Q001', UserSupportstatus: 'info' },
  { UserSupportId: 'Q002', UserSupportstatus: 'grievance' },
  { UserSupportId: 'Q003', UserSupportstatus: 'support' },
  { UserSupportId: 'Q004', UserSupportstatus: 'Review' },
  { UserSupportId: 'Q005', UserSupportstatus: 'info' },
  { UserSupportId: 'Q006', UserSupportstatus: 'grievance' },
  { UserSupportId: 'Q007', UserSupportstatus: 'support' },
  { UserSupportId: 'Q008', UserSupportstatus: 'Review' },
];

const UserSupportTable = () => {
  // State for dropdown visibility
  const [openDropdown, setOpenDropdown] = useState(false);

  // Ref for the dropdown container
  const dropdownRef = useRef(null);

  // Handle click outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        openDropdown &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  return (
    <main className="flex-1 bg-gray-50 p-6 overflow-auto">
      <div className="flex flex-row items-center justify-between mb-4">
        <div className="flex items-center space-x-4 w-1/2">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-orange-500 w-1/2"
          />

          {/* Status Dropdown */}
          <div className="relative flex items-center space-x-2 w-1/2">
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-orange-500 flex items-center gap-2"
            >
              Status <LuFilter />
            </button>
            {openDropdown && (
              <div
                ref={dropdownRef}
                className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50"
              >
                <ul>
                  {["info", "grievance", "support", "Review"].map((status) => (
                    <li key={status} className="mb-2 last:mb-0">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-orange-500"
                        />
                        <span>{status}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Add UserSupport Button */}
        <Link to='/admin/add-usersupport' className="bg-white text-[#FE7A00] px-4 py-2 rounded-md hover:bg-[#FE7A00] hover:text-white flex items-center gap-2">
          <LuCirclePlus /> Add User Support
        </Link>
      </div>

      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr>
            <th className="py-4 px-4 border-b text-center">SI.No</th>
            <th className="py-4 px-4 border-b text-center">User Support ID</th>
            <th className="py-4 px-4 border-b text-center w-1/2">User Support Type</th>
            <th className="py-4 px-4 border-b text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {queries.map((UserSupport, index) => (
            <tr key={index} className="hover:bg-gray-100">
              <td className="py-6 px-4 border-b text-center">{index + 1}</td>
              <td className="py-6 px-4 border-b text-center">{UserSupport.UserSupportId}</td>
              <td className="py-6 px-4 border-b text-center">{UserSupport.UserSupportstatus}</td>
              <td className="py-6 px-4 border-b text-center flex justify-evenly">
                <Link to={`/admin/edit-usersupport/${UserSupport.UserSupportId}`} className="text-orange-500 hover:text-orange-700 mr-2">
                  <FaRegEdit />
                </Link>
                <button className="text-red-500 hover:text-red-700">
                  <FaRegTrashAlt />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};

export default UserSupportTable;