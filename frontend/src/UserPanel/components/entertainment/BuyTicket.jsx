import {useState,useEffect  } from "react";
import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import Gallery from "./Gallery";
import TicketRegistration from "./TicketRegisteration";
import { getEventById } from "../../../Webhooks/UserPanelAPI/entertainment";
import { useParams } from "react-router-dom";
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import PreLoader from "../../shared/PreLoader";

const BuyTicket = () => {
  
  const [loading, setLoading] = useState(false);
  const { eventId } = useParams();
  const [errorMessage, setErrorMessage] = useState("");
  const [error , setError] = useState(false);
  const [data , setData] = useState({
    layoutChart: null,    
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
  });

  useEffect(() => {
    setLoading(true);
    getEventById(eventId)
    .then((response) =>{
      setData(response.data)
      setLoading(false)
    })
    .catch((error) => {
      console.log(error)
      setLoading(false);
      setError(true);
      setErrorMessage(error.message);
    });
  }, [eventId]);


  return (
    <div className="min-h-screen  ">
      <Header />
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


      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <PreLoader />
        </div>
      )}

      <div className={`custom-container mx-auto ${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}>

        {data.layoutChart && (
          <Gallery data={data} />
        )}
        <TicketRegistration data={data} eventId={eventId} />
      </div>
    
      <Footer />
    </div>
  );
};

export default BuyTicket;
