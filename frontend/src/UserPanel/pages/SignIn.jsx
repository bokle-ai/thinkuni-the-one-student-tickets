import React, { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Logo from "../../assets/login/signin.png";
import { Link } from "react-router-dom";
import Container from "../shared/Container";
import Oauth from "../../assets/login/google.png";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import { Login, GoogleOauth , forgotPassword} from "../../Webhooks/UserPanelAPI/login";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import PreLoader from "../shared/PreLoader";

const SignIn = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 700);
  },[]);
  
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [isFormValid, setIsFormValid] = useState(false);

  // success or error messages
  const [Success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [SuccessMessage, setSuccessMessage] = useState("");
  const [ErrorMessage, setErrorMessage] = useState("");

  // Email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password validation
  const validatePassword = (password) => password.length >= 8;

  // Check if form is valid

  useEffect(() => {
    const isPasswordValid = validatePassword(formData.password);
    const isEmailValid = validateEmail(formData.email);

    setIsFormValid(isPasswordValid && isEmailValid);
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isFormValid) {
      const data = {
        ...formData,
      };
      setLoading(true);
      Login(data)
        .then((res) => {
          setSuccess(true);
          setLoading(false);
          setSuccessMessage("Login Successful");
          localStorage.setItem("uuid", res.data.accessToken);
          localStorage.setItem("ruid", res.data.refreshToken);
          window.location.href = "/my-account";
        })
        .catch((err) => {
          setLoading(false);
          setError(true);
          setErrorMessage(err.message);
        });
    } else {
      setLoading(false);
      setError(true);
      setErrorMessage("Please enter valid email and password");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  const handleForgotPassword = () => {
    if (validateEmail(formData.email)) {
      forgotPassword(formData.email)
        .then((res) => {
          setSuccess(true);
          setSuccessMessage("Password reset link sent to " + formData.email);
        })
        .catch((err) => {
          setError(true);
          setErrorMessage(err.message);
        });
    }else{
      setError(true);
      setErrorMessage("Please enter valid email");
    }
  };

  return (
    <>
      <Header />
        {loading && (
          <div className="fixed inset-0 flex items-center justify-center  z-50">
            <PreLoader />
          </div>
        )}
      <div className={`min-h-screen flex items-center justify-center font-primary ${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        } `}>
        <Container>
          {Success && (
            <Snackbar
              open={Success}
              autoHideDuration={4000}
              onClose={() => setSuccess(false)}
            >
              <Alert
                onClose={() => setSuccess(false)}
                severity="success"
                sx={{ width: "100%" }}
              >
                {SuccessMessage}
              </Alert>
            </Snackbar>
          )}
          {error && (
            <Snackbar
              open={error}
              autoHideDuration={4000}
              onClose={() => setError(false)}
            >
              <Alert
                onClose={() => setError(false)}
                severity="error"
                sx={{ width: "100%" }}
              >
                {ErrorMessage}
              </Alert>
            </Snackbar>
          )}
          <div className="bg-white font-primary rounded-3xl shadow-2xl w-full max-w-screen-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className=" w-full lg:w-1/2 bg-[#ffd580] bg-size-200 animate-gradient-move flex items-center justify-center p-8 lg:p-12">
                <img
                  src={Logo}
                  alt="logo"
                  className=" md:max-w-[200px] lg:max-w-[300px] object-cover"
                />
              </div>

              <div className="w-full lg:w-1/2 p-6 lg:p-8">
                <div className="w-full max-w-md mx-auto">
                  <h2 className="text-2xl  mb-6 font-[anton]  text-center">
                    Sign in
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full font-secondary font-[inter]  p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type={passwordVisible ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="w-full p-3 font-secondary font-[inter]  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        {passwordVisible ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="rememberMe"
                          name="rememberMe"
                          checked={formData.rememberMe}
                          onChange={handleChange}
                          className="w-4 h-4 font-secondary border-gray-300 rounded focus:ring-orange-500"
                        />
                        <label
                          htmlFor="rememberMe"
                          className="text-sm font-[inter]  text-gray-600"
                        >
                          Remember me
                        </label>
                      </div>
                      <button
                        type="button"
                        onClick={()=> handleForgotPassword()}
                        className="text-sm font-[inter]  text-[#FE7A00] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#FE7A00] text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                    >
                      Sign In
                    </button>
                  </form>

                  <p className="mt-6 text-center font-[inter]  text-sm text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link
                      to="/sign-up"
                      className="text-[#FE7A00] font-[inter]  hover:underline font-medium"
                    >
                      Sign up
                    </Link>
                    <button
                      type="button"
                      onClick={GoogleOauth}
                      className="flex w-full items-center py-3 px-1 rounded-full border border-white hover:border-orange-500 my-3 transition-colors justify-center"
                    >
                      <img
                        src={Oauth} 
                        height={20}
                        width={20}
                        alt="Sign in with Google"
                      />
                    </button>
                  </p>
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

export default SignIn;
