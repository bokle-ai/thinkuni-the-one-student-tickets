import { Link } from "react-router-dom";
import { CiEdit } from "react-icons/ci";
import { CiTrash } from "react-icons/ci";
import { MdOutlinePreview } from "react-icons/md";
import { deleteEvent } from "../../Webhooks/VendorPanelAPI/products";
import { useState } from "react";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Tooltip from '@mui/material/Tooltip';
import PreLoader from "../../UserPanel/shared/PreLoader";

function EntertainmentProductList({data , vendorCategory }) {
    const [success , setSuccess] = useState(false);
    const [error, setError]=useState(false);
    const [ErrorMessage , setErrorMessage] = useState("");

    const [loading , setLoading] = useState(false);

   


    const handleDelete =(id)=>{
        setLoading(true);
        deleteEvent(id)
        .then((res)=>{
            setSuccess(true);
            setLoading(false);
        })
        .catch((err)=>{
            setError(true);
            setLoading(false);
            setErrorMessage(err.message);
        });        
    }

    return (
        <>
            {loading && (
                <div className="fixed inset-0 flex items-center justify-center  z-50">
                    <PreLoader />
                </div>
            )}

            <div className={`bg-white p-5 rounded-lg shadow-lg mt-5 ${
            loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
            }`}>
       
            {
                success && 
                <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
                <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
                    Event Deleted Successfully 
                </Alert>
                </Snackbar>

            }

            {
            error && (
                <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
                <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
                    {ErrorMessage}
                </Alert>
                </Snackbar>
            )
            }
            <div className="bg-white flex gap-4 justify-between mt-5">
                <table className="w-full h-[fit-content]">
                    <thead>
                    <tr>
                        <th className="p-4 text-center text-[#4f5d77] text-sm">
                        Index
                        </th>
                        <th className="p-4 text-center text-[#4f5d77] text-sm ">
                        Event ID
                        </th>
                        <th className="p-4 text-center text-[#4f5d77] text-sm">
                        Event Name
                        </th>
                        <th className="p-4 text-center text-[#4f5d77] text-sm">
                        Status
                        </th>
                        <th className="p-4 text-center text-[#4f5d77] text-sm">
                        Date
                        </th>
                        <th className="p-4 text-center text-[#4f5d77] text-sm">
                        Action
                        </th>
                    </tr>
                    </thead>
                    <tbody>
                    {data.map((data,index) => (
                        <tr key={index}>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                            {index+1}
                        </td>
                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                            {data.eventID}
                        </td>

                        <td className="p-4 text-start text-[#4f5d77] text-sm flex items-center gap-4">
                            {data.thumbnail && (
                            <img
                                src={data.thumbnail}
                                alt={data.eventName}
                                className="w-[100px] h-[60px] object-cover"
                            />
                            )}
                            {data.eventName}
                        </td>
                        
                        <td className="p-4 text-center text-[#4f5d77] text-sm">
                            <span
                                className={`inline-block text-white text-xs font-medium px-3 py-1 rounded-full ${
                                    data.status === "Pending"
                                        ? "bg-yellow-500"
                                        : data.status === "Active"
                                        ? "bg-green-500"
                                        : data.status === "Rejected"
                                        ? "bg-red-500"
                                        : data.status === "Draft"
                                        ? "bg-blue-500"
                                        : data.status === "Disabled"
                                        ? "bg-gray-500"
                                        : data.status === "Deleted"
                                        ? "bg-black"
                                        : "bg-gray-400"
                                }`}
                            >
                                {data.status === "Pending" ? "Awaiting Approval" : data.status}
                            </span>
                        </td>

                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                            {data.eventDate.startDate.split("T")[0]}
                        </td>

                        <td className="p-4 text-start text-[#4f5d77] text-sm">
                            <div className="flex gap-2">
                                <Tooltip title="Preview">
                                    <Link to={`/preview/entertainment/${data._id}`} className="text-[#425A8B] px-2 py-2 rounded border-[#425A8B] border">
                                        <MdOutlinePreview className="text-[#425A8B]"/>
                                    </Link>
                                </Tooltip>
                                
                                {
                                    data.status !== "Disabled" && ( 
                                        <Tooltip title="Edit">                                       
                                            <Link to={`/vendor/edit-${vendorCategory.toLowerCase()}/${data._id}`}>
                                                <button className="border border-[#425A8B] px-2 py-2 rounded">
                                                    <CiEdit className="text-[#fe7a00] font-bold"/>
                                                </button>
                                            </Link>
                                        </Tooltip>
                                    )
                                }
                                
                                <Tooltip title="Delete">
                                    <button onClick={() => handleDelete(data._id)} className="text-[#425A8B] px-2 py-2 rounded border-[#425A8B] border">
                                        <CiTrash className="text-red-500"/>
                                    </button>
                                </Tooltip>


                            </div>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                    
                </table>
            </div>
        </div>
        {
            ((data.length===0) ||  (data===null)) &&
            <div className="flex justify-center items-center text-center mt-5 p-40">
                <p className="text-2xl text-[#4f5d77]">No Products Found</p>
            </div>
        }
        </>

    )
}

export default EntertainmentProductList;
