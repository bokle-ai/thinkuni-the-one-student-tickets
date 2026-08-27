import { useEffect, useState } from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import UserSidebar from "../shared/userSidebar";
import { LuCirclePlus } from "react-icons/lu";
import { Link } from "react-router-dom";
import { FaRegTrashAlt } from "react-icons/fa";
import { getAddresses, deleteAddress } from "../../Webhooks/UserPanelAPI/address";
import PreLoader from "../shared/PreLoader";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

const Address = () => {
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [ErrorMessage, setErrorMessage] = useState("");
    const [addresses, setAddresses] = useState([]);
    const [allAddresses, setAllAddresses] = useState([]);

    const addressesPerPage = 5; // You can change this number as needed

    const paginate = (addressList, pageNum) => {
        const total = Math.ceil(addressList.length / addressesPerPage);
        setTotalPages(total);

        const startIndex = (pageNum - 1) * addressesPerPage;
        const endIndex = startIndex + addressesPerPage;
        setAddresses(addressList.slice(startIndex, endIndex));
    };

    const PaginationhandleChange = (event, value) => {
        setPage(value);
        paginate(allAddresses, value);
    };

    useEffect(() => {
        setLoading(true);
        getAddresses()
            .then((data) => {
                const fullList = data.data;
                setAllAddresses(fullList);
                paginate(fullList, 1); // Load first page by default
                setLoading(false);
            })
            .catch((error) => {
                setLoading(false);
                setError(true);
                setErrorMessage(error || "An error occurred while fetching addresses.");
            });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="loader">
                    <PreLoader />
                </div>
            </div>
        );
    }

    const handleDelete = (id) => {
        setLoading(true);
        deleteAddress(id)
            .then(() => {
                getAddresses()
                    .then((data) => {
                        const updatedList = data.data;
                        setAllAddresses(updatedList);

                        const newPage = 1; // Reset to first page after deletion
                        setPage(newPage);
                        paginate(updatedList, newPage);
                        setLoading(false);
                        setSuccess(true);
                        setSuccessMessage("Address deleted successfully");
                    })
                    .catch((error) => {
                        setLoading(false);
                        setError(true);
                        setErrorMessage(error || "An error occurred while fetching addresses after deletion.");
                    });
            })
            .catch((error) => {
                setLoading(false);
                setError(true);
                setErrorMessage(error || "An error occurred while deleting the address.");
            });
    };

    return (
        <>
            {error && (
                <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
                    <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
                        {ErrorMessage}
                    </Alert>
                </Snackbar>
            )}

            {success && (
                <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
                    <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
                        {successMessage}
                    </Alert>
                </Snackbar>
            )}

            <Header />
            <div className="container w-[80%] mx-auto mt-10 mb-10 grid grid-cols-12 gap-6">
                <div className="col1 col-span-3 hidden md:block">
                    <UserSidebar />
                </div>

                <div className="col2 col-span-12 md:col-span-9">
                    <div className="flex justify-end">
                        <Link to='/add-address'>
                            <button className="bg-white text-[#FE7A00] px-4 py-2 rounded-md hover:bg-[#FE7A00] hover:text-white flex items-center gap-2 ">
                                <LuCirclePlus /> Add Address
                            </button>
                        </Link>
                    </div>

                    <div className="mt-6"></div>
                    <h2 className="text-2xl font-semibold mb-4 md:hidden text-center block">Your Addresses</h2>
                    <div className="space-y-4">
                        {addresses.length === 0 && <p className="text-center text-gray-600">No addresses found.</p>}
                        {addresses.map((address, index) => (
                            <div key={index} className="p-4 border shadow-md rounded-md flex flex-col md:flex-row justify-between items-start md:items-center">
                                <div>
                                    <Link to={`/edit-address/${address._id}`}>
                                        <p className="text-lg font-medium">{address.flatNumber}</p>
                                        <p>{address.addressLine1} , {address.addressLine2}</p>
                                        <p>{address.city}, {address.pincode}</p>
                                        <p>{address.state}</p>
                                    </Link>
                                </div>

                                <div className="mt-2 md:mt-0 flex items-center gap-4">
                                    <button onClick={() => handleDelete(address._id)} className="px-4 py-2">
                                        <FaRegTrashAlt className="text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="m-10">
                <Stack spacing={2} className="mt-5 items-center">
                    <Pagination count={totalPages} page={page} onChange={PaginationhandleChange} variant="outlined" />
                </Stack>
            </div>

            <Footer />
        </>
    );
};

export default Address;

                