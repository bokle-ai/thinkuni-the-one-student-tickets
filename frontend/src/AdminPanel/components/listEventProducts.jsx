import { getProductsEntertainment } from "../../Webhooks/UserPanelAPI/entertainment";
import { Link } from "react-router-dom";
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';
import { useState, useEffect } from "react";
import Stack from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';
import PreLoader from "../../UserPanel/shared/PreLoader";




const EventsList = () => {

  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit , setLimit] = useState(20);
  const [status , setStatus] = useState("");
  const [filterBy , setFilterBy] = useState("");
  const [loading , setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getProductsEntertainment(page , filterBy , limit, status)
      .then((response) => {
        setData(response.data.data);
        setLoading(false);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setErrorMessage(error);
        setData([]);
      });
  }, []);



  const PaginationhandleChange = (event, value) => {
    setPage(value);
    setLoading(true);
    getProductsEntertainment(value , filterBy, limit , status)
      .then((response) => {
        setLoading(false);
        setData(response.data.data);
        setTotalPages(Math.ceil(response.data.totalEvents / limit));
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setErrorMessage(error.message);
        setData([]);
      });
  };

  // const handleChangeByFilter = (genre) => {
  //   const newFilterBy = genre === "All" ? "" : genre;
  //   setFilterBy(newFilterBy);
  //   setPage(1);
  //   setLoading(true);
  //   getProductsEntertainment(1, newFilterBy, limit, status)
  //     .then((response) => {
  //       setLoading(false);
  //       setData(response.data.data);
  //       setTotalPages(Math.ceil(response.data.totalEvents / limit));
  //     })
  //     .catch((error) => {
  //       setLoading(false);
  //       setError(true);
  //       setErrorMessage(error.message);
  //       setData([]);
  //     });
  // };


  return (
    <>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <PreLoader />
        </div>
      )}
        <main className={`flex-1 bg-gray-50 p-6 overflow-auto ${
      loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
      }`}>
          <div className="flex flex-row items-center justify-between p-4">
            <h2 className="text-2xl font-semibold mb-4">Events</h2>
          </div>
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
            <thead>
              <tr>
                <th className="py-4 px-4 border-b text-center">Index</th>
                <th className="py-4 px-4 border-b text-center">Event ID</th>
                <th className="py-4 px-4 border-b text-center">Event Name</th>
                <th className="py-4 px-4 border-b text-center">Created By</th>
                <th className="py-4 px-4 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((data, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="py-6 px-4 border-b text-center">{index + 1}</td>
                  <td className="py-6 px-4 border-b text-center">{data._id}</td>
                  <td className="py-6 px-4 border-b text-center">{data.eventName}</td>
                  <td className="py-6 px-4 border-b text-center">{data.createdBy}</td>
                  <td className="py-6 px-4 border-b text-center flex justify-evenly">
                    <Link to={`/admin/event-product/${data.eventId}`} className="text-orange-500 hover:text-orange-700 mr-2">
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

        <Stack spacing={2} className="mt-5 items-center">
          <Pagination count={totalPages} variant="outlined"  onChange={PaginationhandleChange} />
        </Stack>
    </>
  );
};

export default EventsList;
