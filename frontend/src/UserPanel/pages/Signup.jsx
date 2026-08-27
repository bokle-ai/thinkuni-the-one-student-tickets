import React, { useState,useEffect } from "react";
import { Eye, EyeOff, Info } from "lucide-react";
import Logo from "../../assets/login/signup.png";
import { Link } from "react-router-dom";
import Container from "../shared/Container";
import Oauth from "../../assets/login/google.png";
import Footer from "../shared/Footer";
import Header from "../shared/Header";
import { Register, handleResendEmail, GoogleOauth } from "../../Webhooks/UserPanelAPI/SignUp";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import PreLoader from "../shared/Preloader";

const SignupPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 700);
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  // Error states for each field
  const [firstNameError, setFirstNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // Success or error messages
  const [Success, setSuccess] = useState(false);
  const [showResendButton, setShowResendButton] = useState(false);
  const [error, setError] = useState(false);
  const [SuccessMessage, setSuccessMessage] = useState("");
  const [ErrorMessage, setErrorMessage] = useState("");

  // Password validation rules
  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password); // At least one uppercase letter
    const hasLowerCase = /[a-z]/.test(password); // At least one lowercase letter
    const hasNumber = /\d/.test(password); // At least one number
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password); // At least one special character

    if (!minLength) return "Password must be at least 8 characters long.";
    if (!hasUpperCase) return "Password must include at least one uppercase letter.";
    if (!hasLowerCase) return "Password must include at least one lowercase letter.";
    if (!hasNumber) return "Password must include at least one number.";
    if (!hasSpecialChar) return "Password must include at least one special character.";
    return "Valid Password";

  };

  // Email validation
  const validateEmail = (email) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return isValid;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear specific field errors on change
    switch (name) {
      case "firstName":
        setFirstNameError("");
        break;
      case "email":
        setEmailError("");
        break;
      case "password":
      case "confirmPassword":
        setConfirmPasswordError("");
        break;
      default:
        break;
    }
  };

  const validateForm = () => {
    let isValid = true;

    // Validate first name
    if (formData.firstName.trim().length < 2) {
      setFirstNameError("First name must be at least 2 characters long.");
      isValid = false;
    } else {
      setFirstNameError("");
    }

    // Validate email
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation) {
      setEmailError("Email is invalid.");
      isValid = false;
    } else {
      setEmailError("");
    }

    // Validate password and confirm password
    const passwordValidation = validatePassword(formData.password);
    if (passwordValidation !== "Valid Password") {
      setConfirmPasswordError(passwordValidation);
      isValid = false;
    } else if (formData.confirmPassword && formData.password !== formData.confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    // Validate terms agreement
    if (!formData.agreeToTerms) {
      setError(true);
      setErrorMessage("You must agree to the terms and conditions.");
      isValid = false;
    } else {
      setError(false);
      setErrorMessage("");
    }

    return isValid;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    // write validate function
    e.preventDefault();
    const { agreeToTerms, confirmPassword, ...dataToSubmit } = formData;

    // Validate the form
    if(validateForm()){
      // Proceed with registration
      setLoading(true);
      Register(dataToSubmit)
      .then((res) => {
        setLoading(false);
        setSuccess(true);
        setShowResendButton(true);
        setSuccessMessage("Registration successful! Please check your email for verification.");
      })
      .catch((err) => {
        setLoading(false);
        setError(true);
        setErrorMessage(err.message || "An error occurred. Please try again.");
      });
    }
  };

  // Resend email functionality
  const ResendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    handleResendEmail(formData.email)
      .then((res) => {
        setSuccess(true);
        setLoading(false);
        setShowResendButton(false);
        setSuccessMessage("Verification email resent successfully!");
      })
      .catch((err) => {
        setError(true);
        setLoading(false);
        setErrorMessage(err.message || "Failed to resend email. Please try again.");
      });
  };

  return (
    <>
      <Header />
        {loading && (
          <div className="fixed inset-0 flex items-center justify-center  z-50">
            <PreLoader />
          </div>
        )}
      <div className={ `min-h-screen flex items-center justify-center font-primary md:px-40 px-4 mt-10 mb-10 ${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}>
        <Container>
          {/* Success Snackbar */}
          {Success && (
            <Snackbar open={Success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
              <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: "100%" }}>
                {SuccessMessage}
              </Alert>
            </Snackbar>
          )}
          {/* Error Snackbar */}
          {error && (
            <Snackbar open={error} autoHideDuration={4000} onClose={() => setError(false)}>
              <Alert onClose={() => setError(false)} severity="error" sx={{ width: "100%" }}>
                {ErrorMessage}
              </Alert>
            </Snackbar>
          )}
          <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-1/2 bg-[#ffd580] flex items-center justify-center p-6 lg:p-12">
                <img src={Logo} alt="logo" className="w-40 md:w-48 lg:w-64 object-cover" />
              </div>
              <div className="w-full lg:w-1/2 p-6 lg:p-8">
                <div className="w-full max-w-md mx-auto">
                  <h2 className="text-xl font-[anton] md:text-2xl mb-4 md:mb-6 text-center">
                    Sign up
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                    {/* First Name */}
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First Name"
                      className="w-full p-2 md:p-3 border font-[inter] border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FE7A00]"
                    />
                    {firstNameError && (
                      <p className="text-red-500 text-sm">{firstNameError}</p>
                    )}
                    {/* Last Name */}
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      className="w-full p-2 md:p-3 border font-[inter] border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FE7A00]"
                    />
                    {/* Email */}
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full p-2 md:p-3 border font-[inter] border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FE7A00]"
                    />
                    {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
                    {/* Password */}
                    <div className="relative">
                      <input
                        type={passwordVisible ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="w-full p-2 md:p-3 border font-[inter] border-gray-300 rounded-lg bg-gray-50 pr-10 focus:outline-none focus:ring-2 focus:ring-[#FE7A00]"
                      />
                      <button
                        type="button"
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {passwordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {/* Confirm Password */}
                    <div className="relative">
                      <input
                        type={confirmPasswordVisible ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        className={`w-full p-2 md:p-3 border font-[inter] rounded-lg bg-gray-50 pr-10 ${
                          confirmPasswordError ? "border-red-500" : "border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-[#FE7A00]`}
                      />
                      <button
                        type="button"
                        onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {confirmPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {confirmPasswordError && (
                      <p className="text-red-500 text-sm">{confirmPasswordError}</p>
                    )}
                    {/* Terms Agreement */}
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="terms"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <label htmlFor="terms" className="text-sm">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-[#706F69] font-[inter]">I agree to the terms</span>
                          <Link to="/terms-and-conditions">
                            <Info className="w-4 h-4" color="#706F69" />
                          </Link>
                        </div>
                      </label>
                    </div>
                    
                    {/* Submit Button */}
                    {!showResendButton && (

                      <button
                        type="submit"
                        className={`w-full py-2 rounded-lg text-sm font-medium ${
                          !firstNameError &&
                          !emailError &&
                          !confirmPasswordError &&
                          formData.agreeToTerms
                            ? "bg-[#ffa700] text-white"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Create Account
                      </button>
                    )}
                    
                    {/* Resend Email Button */}
                    {showResendButton && (
                      <button
                        type="submit"
                        className="w-full py-2 rounded-lg text-sm font-medium bg-[#FE7A00] text-white"
                        onClick={ResendEmail}
                      >
                        Resend Email
                      </button>
                    )}
                  </form>
                  <p className="mt-4 font-[inter] text-center text-sm">
                    Already have an account?{" "}
                    <Link to="/sign-in" className="text-[#FE7A00]">
                      Log in
                    </Link>
                  </p>
                  <button
                    type="button"
                    onClick={GoogleOauth}
                    className="flex w-full items-center justify-center py-2 border rounded-md mt-2"
                  >
                    <img src={Oauth} height={18} width={18} alt="Google" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default SignupPage;