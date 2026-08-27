import Header from "../../components/Header";
import SideBar from "../../components/SideBar";
import Container from "../../components/Container";
import { useState ,useEffect} from "react";
import GeneralEntertainment from "../../components/addEntertainment/GeneralEntertainment";
import TicketDetails from "../../components/addEntertainment/TicketDetails";
import EntertainmentImages from "../../components/addEntertainment/EntertainmentImages";
import EntertainmentAdditional from "../../components/addEntertainment/EntertainmentAdditional";
import { getEventById , putDataHandle } from "../../../Webhooks/VendorPanelAPI/entertainment";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useParams } from "react-router-dom";
import PreLoader from "../../../UserPanel/shared/PreLoader";

function EditEntertainment() {

  const [loading , setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 300);
  }, []);

  const [data , setData] = useState({
    eventName : "",
    eventID : "", 
    eventTag : [],
    venueNotDecided : false,
    eventLocation : {
      place :"",
      latitude : "",
      longitude : "",
      address : "",
    },
    eventDate : {
      startDate : "",
      endDate : "",
    },
    eventTime : {
      startTime : "",
      endTime : "",
    },
    eventDeadline : "",
    description : "",
    ticketTypes : [
      {
        id:1,
        type : "",
        price : "",
        quantity : "",
        description : "",
        studentPrice : 0,
        offerPrice : 0,
      }
    ],
    isOfferProvided : true,
    offers:{
      studentOffer : 10,
      offer: 0,
    },
    isExclusivePartner:null,
    wristTagsApplicable : null,
    tagsDelivery :{
      isTagsPickup : false,
      isTagsDelivered : false,
    },
    featuredImage: null,
    thumbnail: null,
    gallery: [],
    layoutChart: null,
    eventVideo: "",
    languages : [],
    isOpenEvent: null,
    rules :[
      { label: "Kids Friendly", value: "" },
      { label: "Pet Friendly", value: "" },
    ],
    termsAndConditions :[],
    faq :[],
    aboutOrganizer :"",
    eventStatus :"",   
  });



  
  const [errors, setErrors] = useState({});
  const [success , setSuccess] = useState(false);
  const { eventId } = useParams();

  useEffect(() => {
    setLoading(true);
    getEventById(eventId)
    .then((response) => 
      {
        setData(response.data);
        setLoading(false);
      })
    .catch((error) => 
      {console.log(error)
      setLoading(false);
      setErrors({ response : error.message })
    });
  }, []);




  const DynamicSnackbar = ({ errors, setErrors }) => {
    return Object.entries(errors).map(([key, message]) => (
      message && (
        <Snackbar
          key={key}
          open={Boolean(message)}
          autoHideDuration={5000}
          onClose={() => setErrors({ ...errors, [key]: '' })}
        >
          <Alert
            onClose={() => setErrors({ ...errors, [key]: '' })}
            severity="error"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      )
    ));
  };


  const [activeTab, setActiveTab] = useState("general");
  const [publish , setPublish] = useState(false);
  const [draft, setDraft ] = useState(false);


  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handlePublish = () => {
    setPublish(false);
    setLoading(true);
    putDataHandle(data , eventId)
    .then((response) => {
      console.log(response);
      setSuccess(true);  
      setLoading(false);   
    })
    .catch((error) => {
      setLoading(false);
      setErrors({ response : error.message }); 
    })
  };

  const handleDraft = () => {
    const draftId = Date.now();
    const existingDrafts = JSON.parse(localStorage.getItem("drafts")) || {};
    existingDrafts[draftId] = data;
    localStorage.setItem("drafts", JSON.stringify(existingDrafts));
    setDraft(false);
  };


  

  return (
    <div className="flex">
      <div className="bg-gray-100 w-full min-h-screen">
        <SideBar />
        <Header />

        <div>
          {loading && (
            <div className="fixed inset-0 flex items-center justify-center  z-50">
              <PreLoader />
            </div>
          )}


        <Container>
          <div className="flex justify-end items-center">
            <div className="flex items-center gap-12">
              <button
                className="primary-button"
                onClick={() => setDraft(true)}
              >
                Save to Draft
              </button>
              <button
                className="primary-button"
                onClick={() => setPublish(true)}
              >
                Publish
              </button>
            </div>

            <Dialog
              open={publish===true}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title" className="text-center">
                {"PUBLISH EVENT"}
              </DialogTitle>

              <DialogContent>
                <DialogContentText id="alert-dialog-description" className="text-center">
                  Are you sure you want to publish this event?
                </DialogContentText>
              </DialogContent>
              <DialogActions className="!justify-center">
                <Button onClick={() => setPublish(false)}>No</Button>
                <Button onClick={handlePublish} autoFocus>
                  Yes
                </Button>
              </DialogActions>
            </Dialog>

            <Dialog
              open={draft===true}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title" className="text-center">
                {"SAVE TO DRAFT"}
              </DialogTitle>

              <DialogContent>
                <DialogContentText id="alert-dialog-description" className="text-center">
                  Are you sure you want to save this event to draft?
                </DialogContentText>
              </DialogContent>
              <DialogActions className="!justify-center">
                <Button onClick={() => setDraft(false)}>No</Button>
                <Button onClick={handleDraft} autoFocus>
                  Yes
                </Button>
              </DialogActions>
            </Dialog>

            {/* success */}
            {
              success && (
                <Dialog
                  open={success}
                  onClose={() => setSuccess(false)}
                  aria-labelledby="alert-dialog-title"
                  aria-describedby="alert-dialog-description"
                >
                  <DialogTitle id="alert-dialog-title" className="text-center">
                    {"Event Published"}
                  </DialogTitle>
                  <DialogContent>
                    <DialogContentText id="alert-dialog-description" className="text-center">
                      Event has been published successfully
                    </DialogContentText>
                  </DialogContent>
                  <DialogActions className="!justify-center">
                    <Button onClick={() => {
                      setSuccess(false)
                      window.location.href = "/vendor/products";
                    }
                    }>OK</Button> 
                  </DialogActions>
                </Dialog>
              )
            }

            {/* errors */}
            <DynamicSnackbar errors={errors} setErrors={setErrors} />
          </div>
          <div className={`${loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"}`}>
            <div className="p-4 rounded bg-white shadow-lg border border-gray-200 mt-12 flex gap-6">
              <ul className="border-r border-r-gray-200 p-4 pl-0 flex flex-col gap-3 w-1/4">
                <li
                  className={`p-2 rounded cursor-pointer ${
                    activeTab === "general" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                  }`}
                  onClick={() => handleTabChange("general")}
                >
                  General
                </li>
                <li
                  className={`p-2 rounded cursor-pointer ${
                    activeTab === "ticket" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                  }`}
                  onClick={() => handleTabChange("ticket")}
                >
                  Ticket Details
                </li>
                <li
                  className={`p-2 rounded cursor-pointer ${
                    activeTab === "images" ? "text-[#425A8B] bg-[#425A8B33]" : ""
                  }`}
                  onClick={() => handleTabChange("images")}
                >
                  Images
                </li>
                <li
                  className={`p-2 rounded cursor-pointer ${
                    activeTab === "additional"
                      ? "text-[#425A8B] bg-[#425A8B33]"
                      : ""
                  }`}
                  onClick={() => handleTabChange("additional")}
                >
                  Additional Details
                </li>
              </ul>

              <div className="w-full">
                {activeTab === "general" && <GeneralEntertainment  data={data} setData={setData}/>}
                {activeTab === "ticket" && <TicketDetails data={data} setData={setData} />}
                {activeTab === "images" && <EntertainmentImages data={data} setData={setData} />}
                {activeTab === "additional" && <EntertainmentAdditional data={data} setData={setData} />}
              </div>
            </div>
          </div>



        </Container>
      </div>
      </div>
    </div>
  );
}

export default EditEntertainment;
