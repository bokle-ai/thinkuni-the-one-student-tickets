import {change_Password} from "../../Webhooks/UserPanelAPI/login";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import PreLoader from "../shared/PreLoader";
import {useState} from "react"; 


const ChangePassword = () => {
  const [loading ,setLoading] = useState(false);
  const [success , setSuccess] = useState(false);
  const [error , setError] = useState(false);
  const [response , setResponse] = useState("");


  const handleChangePassword = (e) => {
    e.preventDefault();
    
    setLoading(true);
    change_Password()
      .then((response) => {
        setLoading(false);
        setSuccess(true);
        setResponse("Password reset link has been successfully sent to your email.");
      })
      .catch((error) => {
        setLoading(false);
        setError(true);
        setResponse(error.message);   
      });    
  };
  

  return (
    <>
      {success && (
        <Snackbar
          open={success}
          autoHideDuration={4000}
          onClose={() => setSuccess(false)}
        >
          <Alert
            onClose={() => setSuccess(false)}
            severity="success"
            sx={{ width: "100%" }}
          >
            {response}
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
            {response}
          </Alert>
        </Snackbar>
      )}
      {loading && (
          <div className="fixed inset-0 flex items-center justify-center  z-50">
            <PreLoader />
          </div>
        )}
      <div className={`${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        } `}>

          <form onSubmit={handleChangePassword}>         
            <div className="gap-4 my-8">
              <div className="bg-[#ffff] px-4 py-8 rounded-lg  mb-3 relative shadow-lg">
                <button type="submit" className="absolute right-4 top-8 text-md font-medium text-gray-600 hover:text-[#FE7A00]">Change</button>
                <h6 className="text-base font-semibold text-black mb-1">Password</h6>
                <p className="text-sm text-[#4f5d77] block w-[70%]">You can reset or change your password by clicking here</p>
              </div>
            </div>
          </form>

      </div>
    </>
  );
};

export default ChangePassword;
