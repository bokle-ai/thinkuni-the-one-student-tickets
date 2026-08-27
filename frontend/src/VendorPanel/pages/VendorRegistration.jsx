import { useState, useEffect } from "react";
import Header from "../../UserPanel/shared/Header";
import Footer from "../../UserPanel/shared/Footer";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { vendorRegister } from "../../Webhooks/VendorPanelAPI/vendorRegister";
import { ChevronDown, Check, LineChart } from 'lucide-react';
import PreLoader from "../../UserPanel/shared/PreLoader";
import vendor from "../../assets/vendor.png";
import { Link } from "react-router-dom";



const VendorRegistration = () => {
  const [loading, setLoading] = useState(false);


  const [formData, setFormData] = useState({
    name : "",
    companyName: "",
    category: [],
    email: "",
    phoneNumber: "",
    companyAddress: "",
    companyWebUrl: "",
    agreeToTerms: false,
  });


  const [errors, setErrors] = useState({});
  const [success , setSuccess] = useState(false);
  const [responseError , setResponseError] = useState(false);
  const [resError , setResError] = useState("");
  const [successMessage , setSuccessMessage] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);
  
  const options = [
    "Fashion",
    "Food",
    "Education",
    "Entertainment",
    "Stays"
  ];
  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionToggle = (option) => {
    setSelectedOptions(prev => {
      if (prev.includes(option)) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if(!formData.name) newErrors.name = "Name is required.";
    if (!formData.companyName) newErrors.companyName ="Company Name is required.";
    if ((formData.category).length === 0) newErrors.category = "Category is required.";
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid.";
    }
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Mobile Number is required.";
    }
    if (!(/^\d{10}$/.test(formData.phoneNumber))) {
      newErrors.phoneNumber = "Mobile Number must be 10 digits.";
    }
    if (!formData.companyAddress) newErrors.companyAddress = "Address is required.";
    if (!formData.agreeToTerms)
      newErrors.agreeToTerms = "You must agree to the terms.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.companyWebUrl == "" ){
      delete formData.companyWebUrl;
    }

    formData.category = selectedOptions;
    if (validateForm()) {
      setLoading(true);
      delete formData.agreeToTerms;
      vendorRegister(formData)
      .then((response) => {
        setSuccess(true);
        setSuccessMessage("Registration successful! You will be contacted shortly.");
        setLoading(false);
      })
      .catch((error) => {
        console.log(error.message);
        setResponseError(true);
        setResError(error.message);  
        setLoading(false);      
      })      
    }
  };



  return (
    <>
      <Header />
      {
        success && (
          <Snackbar
            open={success}
            autoHideDuration={6000}
            onClose={() => setSuccess(false)}
          >
            <Alert
              onClose={() => setSuccess(false)}
              severity="success"
              sx={{ width: "100%" }}
            >
              {successMessage}
            </Alert>
          </Snackbar>
        )
      }

      {
        responseError && (
          <Snackbar
            open={responseError}
            autoHideDuration={6000}
            onClose={() => setResponseError(false)}
          >
            <Alert
              onClose={() => setResponseError(false)}
              severity="error"
              sx={{ width: "100%" }}
            >
              {resError}
            </Alert>
          </Snackbar>
        )
      }

      
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <PreLoader />
        </div>
      )}

      <div className="min-h-screen flex items-center justify-center font-primary px-4 mt-12 mb-12">
      <div className="bg-white rounded-xl shadow-lg w-[600px] overflow-hidden">
        <div className="flex flex-col">
          <div className="w-full bg-[#ffd580] flex items-center justify-center p-6 lg:p-12">
            <img
              src={vendor}
              alt="logo"
              className="w-40 md:w-48 lg:w-64 object-cover"
            />
          </div>

          <div className="w-full p-6 lg:p-8">
            <div className="w-full max-w-md mx-auto">
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                Vendor Registration
              </h2>
              <form className="space-y-3 md:space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name}</p>
                )}

                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.companyName && (
                  <p className="text-red-500 text-sm">{errors.companyName}</p>
                )}

                <div className="relative w-full">
                  <button
                    onClick={toggleDropdown}
                    className="w-full p-2 md:p-3 flex items-center justify-between border border-gray-300 rounded-lg bg-gray-50 text-left"
                    type="button"
                  >
                    <span className="truncate">
                      {selectedOptions.length === 0 
                        ? "Select Category" 
                        : selectedOptions.length === 1 
                          ? selectedOptions[0] 
                          : `${selectedOptions.length} categories selected`}
                    </span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {options.map((option) => (
                        <div 
                          key={option}
                          className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => handleOptionToggle(option)}
                        >
                          <div className="flex items-center">
                            <div className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center mr-2 bg-white">
                              {selectedOptions.includes(option) && <Check className="h-4 w-4 text-blue-500" />}
                            </div>
                            <span>{option}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {errors.category && (
                  <p className="text-red-500 text-sm">{errors.category}</p>
                )}

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}

                <input
                  type="text"
                  value={formData.phoneNumber}
                  name="phoneNumber"
                  onChange={handleChange}
                  placeholder="Mobile Number"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-sm">{errors.phoneNumber}</p>
                )}

               <input
                  type="text"
                  name="companyAddress"
                  value={formData.companyAddress}
                  onChange={handleChange}
                  placeholder="Company Address"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.companyAddress  && (
                  <p className="text-red-500 text-sm">{errors.companyAddress}</p>
                )}

                <input
                  type="text"
                  name="compantWebUrl"
                  value={formData.companyWebUrl}
                  onChange={handleChange}
                  placeholder="Company Web URL / Social Media URL"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg bg-gray-50"
                />
                {errors.companyWebUrl && (
                  <p className="text-red-500 text-sm">{errors.companyWebUrl}</p>
                )}

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />
                  <Link to="/vendor/terms-and-conditions" className="hover:underline">
                    <label htmlFor="terms" className="text-sm">
                      I agree to the terms and conditions
                    </label>
                  </Link>
                </div>
                {errors.agreeToTerms && (
                  <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#ff9800] hover:bg-[#e68900] text-white font-bold py-2 md:py-3 rounded-lg"
                >
                  Register
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                By registering, you agree to our terms of service and privacy
                policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>


      <Footer />
    </>

  );
};

export default VendorRegistration;
