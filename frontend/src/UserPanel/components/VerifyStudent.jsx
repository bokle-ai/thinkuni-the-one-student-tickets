import ImageUpload from "../../VendorPanel/components/ImageUpload";
import { useState,useEffect } from "react";

function VerifyStudent() {
    const [status, setStatus] = useState(null); 

    useEffect(() => {
        if (status === "verified") {
            localStorage.setItem("isVerified", true);
            window.location.reload();
        }
    }, [status]);


    const handleSubmit = () => {
        // Simulated verification logic (replace with actual API call)
        //image upload has to be done 
        setStatus("pending");
        setTimeout(() => {
            // Mock verification status
            const isVerified = Math.random() > 0.5; 
            setStatus(isVerified ? "verified" : "rejected");
        }, 10000);
    };

    return (
        <div className="flex flex-col md:flex-row  rounded-lg shadow-lg w-full bg-white p-4 border border-gray-200">
            <div className="w-full max-w-2xl mx-auto md:py-8 md:px-7 p-3 flex flex-col gap-6">
                <h2 className="text-xl font-semibold text-center ">
                    Verify Now
                </h2>
                <div className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-md text-black text-center">
                        Upload your student ID card for verification.
                    </p>
                </div>

                <ImageUpload type={"image"} multiple={false}/>

                <button
                    onClick={handleSubmit}
                    className={`w-full py-3 rounded-lg font-medium transition-all ${status === "verified" ? "bg-gray-400 cursor-not-allowed" : "bg-[#FE7A00] text-white hover:bg-orange-600"}`}
                    disabled={status === "verified"}
                >
                    {status === "verified" ? "Verified" : "Submit for Verification"}
                </button>

                {status === "pending" && (
                    <p className="text-center text-yellow-500 mt-4">Verification in progress...</p>
                )}

                {status === "verified" && (
                    <p className="text-center text-green-500 mt-4">Your student ID has been verified successfully!</p>
                )}

                {status === "rejected" && (
                    <p className="text-center text-red-500 mt-4">Verification failed. Please upload a valid student ID.</p>
                )}
            </div>
        </div>
    );
}

export default VerifyStudent;
