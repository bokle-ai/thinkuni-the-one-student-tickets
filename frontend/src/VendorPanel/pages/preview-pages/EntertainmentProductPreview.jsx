import React, { useRef, useState,useEffect  } from "react";
import Header from "../../../UserPanel/shared/Header";
import Footer from "../../../UserPanel/shared/Footer";
import PreLoader from "../../../UserPanel/shared/PreLoader";
import { getEventById } from "../../../Webhooks/UserPanelAPI/entertainment";
import BannerSection from "../../../UserPanel/components/entertainment/BannerSection";
import About from "../../../UserPanel/components/entertainment/About";
import EventGuide from "../../../UserPanel/components/entertainment/EventGuide";
import Venue from "../../../UserPanel/components/entertainment/Venue";
import VideoPlayer from "../../../UserPanel/components/entertainment/VideoPlayer";
import GalleryImages from "../../../UserPanel/components/entertainment/GalleryImages";
import TermsAndConditions from "../../../UserPanel/components/entertainment/TermsAndConditions";
import FAQSection from "../../../UserPanel/components/entertainment/FAQSection";
import EventSlider from "../../../UserPanel/components/entertainment/EventSlider";
import { useParams } from "react-router-dom";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';


const EntertainmentProductPreview = () => {
  const footerRef = useRef(null);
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

  const [errorMessage, setErrorMessage] = useState({});
  const [error , setError] = useState(false);
  const { eventId } = useParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getEventById(eventId)
    .then((response) => {
      setData(response.data);
      setLoading(false);
    })
    .catch((error) => {
      console.log(error)
      setLoading(false);
      setErrorMessage({ response : error.message});
    });
  }, [eventId]);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <PreLoader />
        </div>
      )}

      <div className={`${
        loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
      }`}>

      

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
              {errorMessage}
            </Alert>
          </Snackbar>
        )}

        <Header />
          <div className="custom-container mx-auto">
            
          <BannerSection data={data}/>

          <About data={data}/>
          <EventGuide data={data}/>
          {
            data.eventLocation.venueNotDecided===false && (
              <Venue data={data}/>
            )
          }
          {
            data.eventVideo!=="" && (
              <VideoPlayer data={data}/>
            )
          }
          {
            data.gallery.length > 0 && (
              <GalleryImages data={data} />
            )
          }
          <TermsAndConditions data={data}/>
          <FAQSection data={data}/>
          </div>
          <EventSlider  data={data}/>
          <div ref={footerRef}>
            <Footer />
          </div>
        </div>

    </>
  );
};

export default EntertainmentProductPreview;
