import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import UserSidebar from "../shared/userSidebar";
import { Link } from "react-router-dom";
import { getAddressById , updateAddress} from "../../Webhooks/UserPanelAPI/address";
import PreLoader from "../shared/PreLoader";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';



function EditAddress() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [formData, setFormData] = useState({
        _id: "",
        pincode: "",
        flatNumber: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
    });
    const { id } = useParams();
    
    useEffect(() => { 
        setLoading(true);         
        getAddressById(id)
            .then((data) => {
                setLoading(false);
                setFormData(data.data);             
            })
            .catch((error) => {
                setLoading(false);
                setError(true);
                setErrorMessage(error || "An error occurred while fetching the address.");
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

    const validate = () => {
        const { flatNumber, addressLine1, addressLine2, city, state, pincode } = formData;
        if (!flatNumber || !addressLine1 || !addressLine2 || !city || !state || !pincode) {
            alert("Please fill all the fields");
            return false;
        }
        if (!/^\d{6}$/.test(pincode)) {
            alert("Pincode must be a 6-digit number");
            return false;
        }
        return true;
    };

    const handleSubmit = () => {
        setLoading(true);        
        if (validate()) {
            updateAddress(id,formData)
            .then((response) => {
                getAddressById(id)
                .then((data) => {
                    setLoading(false);
                    setSuccess(true);
                    setSuccessMessage("Address updated successfully!");
                    setFormData(data.data);     
                })
                .catch((error) => {
                    setLoading(false);
                    setError(true);
                    setErrorMessage(error || "An error occurred while fetching the updated address.");
                });
            })
            .catch((error) => {
                setLoading(false);
                setError(true);
                setErrorMessage(error || "An error occurred while updating the address.");
            });
        }
    };



    return (

        <>
        {
        error && (
            <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
            <Alert onClose={() => setError(false)} severity="error" sx={{ width: '100%' }}>
                {errorMessage}
            </Alert>
            </Snackbar>
        )
        }

        {
        success && (
            <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
            <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
                {successMessage}
            </Alert>
            </Snackbar>
        )
        }

        <Header />
            <div className="container w-[80%] mx-auto mt-10 mb-10 grid grid-cols-12 gap-6">
                <div className="col1 col-span-3 hidden md:block">
                    <UserSidebar />
                </div>

                <div className="col2 col-span-12 md:col-span-9">
                    <div className="w-full flex flex-col gap-4 mt-2 mb-5 text-center">
                        <h2>Edit Address</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="form-group">
                        <input
                            type="text"
                            id="pincode"
                            placeholder="Pincode"
                            className="form-control"
                            value={formData.pincode}
                            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        />
                        </div>
                        <div className="form-group">
                        <input
                            type="text"
                            id="doorNumber"
                            placeholder="Door Number"
                            className="form-control"
                            value={formData.flatNumber}
                            onChange={(e) => setFormData({ ...formData, flatNumber: e.target.value })}
                        />
                        </div>
                        <div className="form-group">
                        <input
                            type="text"
                            id="firstLine"
                            placeholder="First Line"
                            className="form-control"
                            value={formData.addressLine1}
                            onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                        />
                        </div>
                        <div className="form-group">
                        <input
                            type="text"
                            id="secondLine"
                            placeholder="Second Line"
                            className="form-control"
                            value={formData.addressLine2}
                            onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                        />
                        </div>
                        <div className="form-group">
                        <input
                            type="text"
                            id="city"
                            placeholder="City"
                            className="form-control"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        />
                        </div>
                        <div className="form-group">
                        <input
                            type="text"
                            id="state"
                            placeholder="State"
                            className="form-control"
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <Link to='#'>
                            <button onClick={handleSubmit} className="primary-button flex items-center gap-2 mt-5 !bg-[#FE7A00] ">
                             Submit
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        <Footer />
        </>
    

    );
}

export default EditAddress;