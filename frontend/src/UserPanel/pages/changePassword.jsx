import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Container from "../shared/Container";
import Logo from "../../assets/login/signin.png";
import {  useState } from "react";
import { useLocation } from "react-router-dom";
import { changePassword } from "../../Webhooks/UserPanelAPI/login";
import { Eye, EyeOff } from "lucide-react";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import PreLoader from "../shared/PreLoader";


const ChangePassword = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState(false);
  const [errorResponse, setErrorResponse] = useState(false);
  const [response, setResponse] = useState("");

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);


  const token = queryParams.get("token");
  const userId = queryParams.get("userId");


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (password.length < 8 || !/[A-Z]/.test(password)) {
      setError("Password must be at least 8 characters long and contain at least one uppercase letter.");
      return;
    }

    const data = {
      password,
      token,
      userId,
    };

    setLoading(true);
    changePassword(data)
      .then((response) => {
        setLoading(false);
        setSuccessResponse(true);
        setResponse("Password changed successfully.");
        setFormData({ password: "", confirmPassword: "" });
        window.location.href = "/sign-in";   
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error during change password:", String(error.message));
        setErrorResponse(true);
        setResponse(error.message);
      });
  };


  return (
    <>
      {successResponse && (
        <Snackbar
          open={successResponse}
          autoHideDuration={4000}
          onClose={() => setSuccessResponse(false)}
        >
          <Alert
            onClose={() => setSuccessResponse(false)}
            severity="success"
            sx={{ width: "100%" }}
          >
            {response}
          </Alert>
        </Snackbar>
      )}

      {errorResponse && (
        <Snackbar
          open={errorResponse}
          autoHideDuration={4000}
          onClose={() => setErrorResponse(false)}
        >
          <Alert
            onClose={() => setErrorResponse(false)}
            severity="error"
            sx={{ width: "100%" }}
          >
            {response}
          </Alert>
        </Snackbar>
      )}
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
          <div className="bg-white font-primary rounded-3xl shadow-2xl w-full max-w-screen-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-1/2 bg-[#ffd580] bg-size-200 animate-gradient-move flex items-center justify-center p-8 lg:p-12">
                <img
                  src={Logo}
                  alt="logo"
                  className="md:max-w-[200px] lg:max-w-[300px] object-cover"
                />
              </div>

              <div className="w-full lg:w-1/2 p-6 lg:p-8">
                <div className="w-full max-w-md mx-auto">
                  <h2 className="text-2xl mb-6 font-[anton] text-center">Change Password</h2>
                  {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                  {success && <p className="text-green-500 text-sm mb-2">{success}</p>}
                  <form onSubmit={handleChangePassword} className="space-y-4">
                  <div className="relative">
                      <input
                        type={passwordVisible ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="w-full p-2 md:p-3 border font-[inter] border-gray-300 rounded-lg bg-gray-50 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500"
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
                          formData.password !== formData.confirmPassword ? "border-red-500" : "border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-orange-500`}
                      />
                      <button
                        type="button"
                        onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {confirmPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#FE7A00] text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                    >
                      Change Password
                    </button>
                  </form>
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

export default ChangePassword;
