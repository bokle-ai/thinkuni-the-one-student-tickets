import { useState,useEffect } from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import UserSidebar from "../shared/userSidebar";
import ProfileGeneral from "../components/ProfileGeneral";
import VerifyStudent from "../components/VerifyStudent";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';





const MyAccount= ()=> {
  const [open, setOpen] = useState(true);
  const [student, setStudent] = useState(false);
  const [notStudent, setNotStudent] = useState(false);
  const [VerifyNowDialogue, setVerifyNowDialogue] = useState(false);
  const [NotAStudentDialogue, setNotAStudentDialogue] = useState(false);
  
  const handleClose = () => {
    setOpen(false);
  };
  
  const handleCloseStudent = () => {
    setVerifyNowDialogue(false);
  };
  
  const handleCloseNotStudent = () => {
    setNotAStudentDialogue(false);
  };
  
  const VerifyNow = () => {
    setOpen(false);
    setVerifyNowDialogue(true);
  };
  
  const confirmNotAStudent = () => {
    setOpen(false);
    setNotAStudentDialogue(true);
  };
  
  const handleConfirmStudent = () => {
    setStudent(true);
    setVerifyNowDialogue(false);
  };
  
  const handleConfirmNotStudent = () => {
    setNotStudent(true);
    setNotAStudentDialogue(false);
  };

  useEffect(() => {
    if (student) {
      const verifyStudentDiv = document.getElementById('verifyStudent');
      if (verifyStudentDiv) verifyStudentDiv.scrollIntoView({ behavior: 'smooth' });
    }
  }, [student]);

  console.log("Student:", student);
  console.log("Not Student:", notStudent);

  const studentStatus = localStorage.getItem("isVerified");


  return (
    <>
      <Header />
      <div className="container w-[80%] mx-auto mt-10 mb-10 grid grid-cols-12 gap-6">
        <div className="col1 col-span-3 hidden md:block">
            <UserSidebar />
        </div>

        <div className="col2 col-span-12 md:col-span-9">
          <h2 className="text-2xl font-bold text-center mt-2 mb-2 block md:hidden">
            My Account
          </h2>
          <ProfileGeneral />


          {
            student && !studentStatus && (
              <div className="my-10" id="verifyStudent">
                <VerifyStudent />
              </div>
            )
          }

        </div>
      </div>

      {
        !studentStatus && (
          <>
           {/* initial dialog box */}
          <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" className="text-center">
          {"Are you a college student?"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description" className="text-center">
            Get exclusive discounts on all product and services by verifying your student status.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="!justify-center">
          <Button onClick={confirmNotAStudent}>No</Button>
          <Button onClick={VerifyNow} autoFocus>
            Yes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Verify Now dialog box */}
      <Dialog
        open={VerifyNowDialogue}
        onClose={handleCloseStudent}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" className="text-center">
          {"Verify Now"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description" className="text-center">
            Upload your student ID card for verification and get exclusive discounts on all products and services.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="!justify-center">
          <Button onClick={handleCloseStudent}>No</Button>
          <Button onClick={handleConfirmStudent} autoFocus>
            Yes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Not a student dialog box */}
      <Dialog
        open={NotAStudentDialogue}
        onClose={handleCloseNotStudent}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" className="text-center">
          {"Are you sure you are not a college student?"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="alert-dialog-description" className="text-center">
            You will not be able to avail the exclusive student discounts. 
          </DialogContentText>
        </DialogContent>
        <DialogActions className="!justify-center">
          <Button onClick={handleCloseNotStudent}>No</Button>
          <Button onClick={handleConfirmNotStudent} autoFocus>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
      </>
        )
        
      }
      <Footer />
    </>
  );
};

export default MyAccount;
