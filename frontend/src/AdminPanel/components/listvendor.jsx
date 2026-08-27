import React, { useState, useRef, useEffect } from 'react';
import { LuCirclePlus, LuFilter } from "react-icons/lu";
import { Link } from "react-router-dom";
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';

const vendors = [
  { vendorId: 'V001', company: 'Company A' },
  { vendorId: 'V002', company: 'Company B' },
  { vendorId: 'V003', company: 'Company C' },
  { vendorId: 'V004', company: 'Company D' },
  // Add more vendors as needed
];

const VendorTable = () => {
  const [openDropdown, setOpenDropdown] = useState(false);

  // Ref for the dropdown container
  const dropdownRef = useRef(null);

  // Handle click outside to close the dropdown
  const handleClickOutside = (e) => {
    if (
      openDropdown &&
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target)
    ) {
      setOpenDropdown(false);
    }
  };

  // Cleanup event listener on unmount
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  // Status options
  const STATUS_OPTIONS = ["Status 1", "Status 2", "Status 3"];

  return (
    <main className="flex-1 bg-gray-50 p-6 overflow-auto">
      <div className="flex flex-row items-center justify-between py-4 ">
        <div className="flex items-center space-x-4 w-1/2">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-orange-500 w-1/2"
          />

          {/* Filters */}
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
                  {STATUS_OPTIONS.map((status) => (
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

        <Link to='/admin/add-vendor' className="bg-white text-[#FE7A00] px-4 py-2 rounded-md hover:bg-[#FE7A00] hover:text-white flex items-center gap-2 ">
          <LuCirclePlus /> Add Vendor
        </Link>
      </div>
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead>
          <tr>
            <th className="py-4 px-4 border-b text-center">Index</th>
            <th className="py-4 px-4 border-b text-center">Vendor ID</th>
            <th className="py-4 px-4 border-b text-center w-1/2">Company</th>
            <th className="py-4 px-4 border-b text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor, index) => (
            <tr key={index} className="hover:bg-gray-100">
              <td className="py-6 px-4 border-b text-center">{index + 1}</td>
              <td className="py-6 px-4 border-b text-center">{vendor.vendorId}</td>
              <td className="py-6 px-4 border-b text-center">{vendor.company}</td>
              <td className="py-6 px-4 border-b text-center flex justify-evenly">
                <Link to={`/admin/edit-vendor/${vendor.vendorId}`} className="text-orange-500 hover:text-orange-700 mr-2">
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

export default VendorTable;