import { Link } from "react-router-dom";
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';
import { useState, useEffect } from "react";




const CareerList = () => {

  const [data, setData] = useState([{
    jobId: "243542",
    jobName: "Software Engineer",
    createdBy: "Admin",
  }]);



  return (
    <>
   
        <main className={`flex-1 bg-gray-50 p-6 overflow-auto`}>
          <div className="flex flex-row items-center justify-between p-4">
            <h2 className="text-2xl font-semibold mb-4">Jobs</h2>
          </div>
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
            <thead>
              <tr>
                <th className="py-4 px-4 border-b text-center">Index</th>
                <th className="py-4 px-4 border-b text-center">Job ID</th>
                <th className="py-4 px-4 border-b text-center">Job Name</th>
                <th className="py-4 px-4 border-b text-center">Created By</th>
                <th className="py-4 px-4 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((data, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="py-6 px-4 border-b text-center">{index + 1}</td>
                  <td className="py-6 px-4 border-b text-center">{data.jobId}</td>
                  <td className="py-6 px-4 border-b text-center">{data.jobName}</td>
                  <td className="py-6 px-4 border-b text-center">{data.createdBy}</td>
                  <td className="py-6 px-4 border-b text-center flex justify-evenly">
                    <Link to={`/admin/career-product/${data.jobId}`} className="text-orange-500 hover:text-orange-700 mr-2">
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
    </>
  );
};

export default CareerList;
