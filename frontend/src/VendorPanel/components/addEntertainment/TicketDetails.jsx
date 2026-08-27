import { useState,useEffect} from "react";
import { Snackbar, Alert } from '@mui/material';
import { Info } from "lucide-react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";


function TicketDetails({ data, setData}) {

  const [errors, setErrors] = useState({});
  const [success , setSuccess] = useState(false);
  const [ticketVariants, setTicketVariants] = useState(data.ticketTypes);

  //dialogue box
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if(data.offers.offer > data.offers.studentOffer){
      setData((prevData) => ({
        ...prevData,
        offers: {
          ...prevData.offers,
          studentOffer: data.offers.offer,
        },
      }))
    }
  }, [data.offers.offer, data.offers.studentOffer]);

  

  const validate = () => {
    const errors = {};  
    if(ticketVariants.some(ticket => !ticket.type || !ticket.price || !ticket.quantity )){
      errors.ticketVariants = 'Please fill all the ticket details!';
    }
    if(data.isOfferProvided && ticketVariants.some(ticket => !ticket.offerPrice || !ticket.studentPrice)){
      errors.offers = 'Please fill the offer price and student price for all the tickets!';
    }
    if(data.wristTagsApplicable === null){
      errors.eventTags = 'Please enter the event tags!';
    }

    if (ticketVariants.some((ticket, index, self) =>
      self.findIndex(t => t.type === ticket.type) !== index)) {
      errors.duplicateType = 'Ticket types must be unique!';
    }

    if(data.isExclusivePartner === null){
      errors.isExclusivePartner = 'Please select about Exclusive Partner';
    }
    
    setErrors(errors);

    if(Object.keys(errors).length === 0) return true;
  };
   


  const DynamicSnackbar = ({ errors, setErrors }) => {
    return Object.entries(errors).map(([key, message]) => (
      message && (
        <Snackbar
          key={key}
          open={Boolean(message)}
          autoHideDuration={4000}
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

  const calculateDiscountedPrices = (price) => {
    const studentPrice = Number((price * (1 - data.offers.studentOffer / 100)).toFixed(2));
    const offerPrice = Number((price * (1 - data.offers.offer / 100)).toFixed(2));

    if (Math.abs(studentPrice + offerPrice - price) < 0.01) {
      return { 
        studentPrice: Number(price.toFixed(2)), 
        offerPrice: Number(price.toFixed(2)) 
      };
    }
    
    return { 
      studentPrice: Number(studentPrice.toFixed(2)), 
      offerPrice: Number(offerPrice.toFixed(2)) 
    };
  };

  const handleInputChange = (id, field, value) => {
    const updatedVariants = ticketVariants.map((variant) => {
      if (variant.id === id) {
        const updatedVariant = { ...variant, [field]: value };
  
        if (data.isOfferProvided===true && field === 'price') {
          const { studentPrice, offerPrice } = calculateDiscountedPrices(Number(value));
          updatedVariant.studentPrice = studentPrice;
          updatedVariant.offerPrice = offerPrice;
        }
  
        return updatedVariant;
      }
      return variant;
    });
  
    setTicketVariants(updatedVariants);
  };


 
  const handleOfferChange = (e) => {
    const { id, value } = e.target;
    let newValue = value; // Keep as string for typing
  
    setData((prevData) => ({
      ...prevData,
      offers: {
        ...prevData.offers,
        [id === "studentOffer" ? "studentOffer" : "offer"]: newValue, // Allow typing
      },
    }));
  };


  const handleOfferBlur = (e) => {
    const { id, value } = e.target;
    let newValue = Number(value.trim()); 
  
    if (id === "studentOffer") {
      const minVal = data.isExclusivePartner ? 8 : 10;
      newValue = Math.max(minVal, Math.min(newValue, 100)); 
    } else if (id === "offer") {
      newValue = Math.max(0, Math.min(newValue, 100));
    }
  
    setData((prevData) => ({
      ...prevData,
      offers: {
        ...prevData.offers,
        [id === "studentOffer" ? "studentOffer" : "offer"]: newValue,
      },
    }));
  
    if (data.isOfferProvided) {
      const updatedVariants = ticketVariants.map((variant) => {
        const { studentPrice, offerPrice } = calculateDiscountedPrices(Number(variant.price));
        return { ...variant, studentPrice, offerPrice };
      });
  
      setTicketVariants(updatedVariants);
    }
  };


  const handleChange = (e, id) => {
    const { id: fieldId, value } = e.target;
    handleInputChange(id, fieldId, value);
  };

  const addVariant = () => {
    const newId = Math.max(...ticketVariants.map(v => v.id), 0) + 1;
    setTicketVariants([...ticketVariants, { id: newId, type: '', price: '', quantity: '' }]);
  };

  const deleteVariant = (id) => {
    if (ticketVariants.length === 1) return;    
    const updatedVariants = ticketVariants.filter(variant => variant.id !== id);
    setTicketVariants(updatedVariants);
  };


  const handleSave = () => {
    if(validate()){
      setSuccess(true);    
    };
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setData({ ...data, ticketTypes: ticketVariants });
  };

  const handleTagsDeliveryChange = (key, value) => {
    setData({
        ...data,
        tagsDelivery: {
            ...data.tagsDelivery,
            [key]: value
        }
    });
  };

  useEffect(() => {
    if (!data.isOfferProvided) {
      const updatedVariants = ticketVariants.map((variant) => ({
        ...variant,
        studentPrice: 0,
        offerPrice: 0,
      }));
      setTicketVariants(updatedVariants);
      setData(() => ({
        ...data,
        offers: {
          studentOffer: 0,
          offer: 0,
        },
        ticketTypes: updatedVariants,
      }));
    }
  }, [data.isOfferProvided]);




  return (
    <>
      <DynamicSnackbar errors={errors} setErrors={setErrors} />
      {
        success && (
          <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
            <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
              Data Saved Successfully , please move on to next tab
            </Alert>
          </Snackbar>
        )
      }
      <div id="ticket-details" className="w-full py-8 px-16">
      <div className="flex gap-12 py-5">
        <label htmlFor="provideOffers" className="form-label">
          Willing To Provide Offers? <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              id="provideOffersYes"
              name="provideOffers"
              className="form-radio"
              checked={data.isOfferProvided===true}
              onChange={() => {
                setData(() => ({
                  ...data,
                  isOfferProvided: true,
                  offers: {
                    studentOffer: 10,
                    offer: 0
                  }
                }));
              }}
            />
            <label htmlFor="provideOffersYes" className="form-label ml-2">
              Yes
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              id="provideOffersNo"
              name="provideOffers"
              className="form-radio"
              checked={data.isOfferProvided===false}
              onChange={() => {
                setData(() => ({
                  ...data,
                  isOfferProvided: false,
                  isExclusivePartner: false,

                }));
              }
              }
            />
            <label htmlFor="provideOffersNo" className="form-label ml-2">
              No
            </label>
          </div>
        </div>
      </div>

      {/* Exclusive Partner */}
      <div className="flex gap-12 mb-5 mt-2">
        <label htmlFor="monopoly" className="form-label">Exclusive Partner? <span className="text-red-500">*</span></label>
        <div className="flex items-center gap-4">
            <input
                type="radio"
                id="isExclusivePartnerYes"
                name="monopoly"
                className="form-radio"
                checked={data.isExclusivePartner===true}
                onChange={() => setData({ ...data, isExclusivePartner: true,offers: { studentOffer: 8, offer: 0 } })}
            />
            <label htmlFor="isExclusivePartnerYes" className="form-label ml-2">Yes</label>

            <input
                type="radio"
                id="isExclusivePartnerNo"
                name="monopoly"
                className="form-radio"
                checked={data.isExclusivePartner===false}
                disabled={data.isOfferProvided===false}
                onChange={() => setData({ ...data, isExclusivePartner: false, offers: { studentOffer: 10, offer: 0 } })}
            />
            <label htmlFor="isExclusivePartnerNo" className="form-label ml-2">No</label>
        </div>
      </div>



      <div id="offer-div" className="flex flex-col gap-4 rounded">
        <div className="form-group">
          <label htmlFor="studentOffer" className="form-label w-1/2 flex gap-2 items-center">
            Student Offer %<Info className="w-4 h-4" color="#fd9800" onClick={() => setOpen(true)} />
          </label>
          <input
            type="number"
            id="studentOffer"
            placeholder="Student Offer"
            value={data.offers.studentOffer}
            onChange={handleOfferChange}
            onBlur={handleOfferBlur}
            disabled={data.isOfferProvided===false}
            className="form-control w-1/2"
          />
        </div>

        <div className="form-group mb-5">
          <label htmlFor="regularOffer" className="form-label w-1/2 flex gap-2 items-center">
            Regular Offer  %<Info className="w-4 h-4" color="#fd9800" onClick={() => setOpen(true)} />
          </label>
          <input
            type="number"
            id="offer"
            placeholder="Regular Offer"
            value={data.offers.offer}
            onChange={handleOfferChange}
            onBlur={handleOfferBlur}
            className="form-control w-1/2"
            disabled={data.isOfferProvided===false}
          />
        </div>
        <hr className="mb-10"></hr>
      </div>


      <div className="p-4 max-w-4xl mx-auto bg-white rounded-lg ">
        <h2 className="text-2xl font-bold mb-6 text-center">Add Ticket Details</h2>
        
        <form onSubmit={handleSubmit}>
          {ticketVariants.map((variant, index) => (
            <div key={variant.id} className="mb-6 p-6 rounded-lg bg-gray-50 border border-orange-200 shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Variant {index + 1}</h3>
                <button 
                  type="button"
                  onClick={() => deleteVariant(variant.id)}
                  disabled={ticketVariants.length === 1}
                  className={`px-3 py-1 rounded-md text-white ${
                    ticketVariants.length === 1 ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  Delete Variant
                </button>
              </div>
              
              <div className="ticket-variant flex flex-col gap-6">
                <div className="form-group flex items-center">
                  <label htmlFor={`type-${variant.id}`} className="form-label w-1/2">Ticket Type <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="type"
                    placeholder="Ticket Type"
                    value={variant.type}
                    onChange={(e) => handleChange(e, variant.id)}
                    className="form-control w-1/2 px-3 py-2 border rounded-md"
                    required
                  />
                </div>

                <div className="form-group flex items-center">
                  <label htmlFor={`price-${variant.id}`} className="form-label w-1/2">Actual Price <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    id="price"
                    placeholder="0"
                    value={variant.price}
                    onChange={(e) => handleChange(e, variant.id)}
                    className="form-control w-1/2 px-3 py-2 border rounded-md"
                    required
                  />
                </div>

                <div className="form-group flex items-center">
                  <label htmlFor={`studentPrice-${variant.id}`} className="form-label w-1/2">Student Price</label>
                  <input
                    type="text"
                    id="studentPrice"
                    placeholder="Student Price"
                    value={variant.studentPrice}
                    disabled
                    className="form-control w-1/2 px-3 py-2 border rounded-md"
                  />
                </div>

                <div className="form-group flex items-center">
                  <label htmlFor={`offerPrice-${variant.id}`} className="form-label w-1/2">Offer Price</label>
                  <input
                    type="text"
                    id="offerPrice"
                    placeholder="Offer Price"
                    value={variant.offerPrice}
                    disabled
                    className="form-control w-1/2 px-3 py-2 border rounded-md"
                  />
                </div>

                <div className="form-group flex items-center">
                  <label htmlFor={`quantity-${variant.id}`} className="form-label w-1/2">SKU <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    id="quantity"
                    placeholder="SKU"
                    value={variant.quantity}
                    onChange={(e) => handleChange(e, variant.id)}
                    className="form-control w-1/2 px-3 py-2 border rounded-md"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor={`description-${variant.id}`} className="form-label mb-2 block">Ticket Description <span className="text-red-500">*</span></label>
                  <textarea
                    id="description"
                    placeholder="Description"
                    value={variant.description}
                    onChange={(e) => handleChange(e, variant.id)}
                    className="form-control w-full px-3 py-2 border rounded-md"
                    rows={3}
                  ></textarea>
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={addVariant}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 ml-5"
            >
              Add New Ticket
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 mr-5"
            >
              Save Ticket Details
            </button>
            
         </div>
        </form>
      </div>
        
    </div>

      <div className="flex flex-col gap-6 w-full py-2 px-16">
        <hr className="mb-2 mt-2"></hr>

        {/* Event Tags Applicable */}
        <div className="flex gap-12">
                <label htmlFor="eventTags" className="form-label">Is Event Tags Applicable? <span className="text-red-500">*</span></label>
                <div className="flex items-center gap-4">
                    <input
                        type="radio"
                        id="eventTagsYes"
                        name="eventTags"
                        className="form-radio"
                        checked={data.wristTagsApplicable === true}
                        onChange={() => setData({ 
                            ...data, 
                            wristTagsApplicable: true 
                        })}
                    />
                    <label htmlFor="eventTagsYes" className="form-label ml-2">Yes</label>

                    <input
                        type="radio"
                        id="eventTagsNo"
                        name="eventTags"
                        className="form-radio"
                        checked={data.wristTagsApplicable===false} 
                        onChange={() => setData({
                            ...data,
                            wristTagsApplicable: false,
                            tagsDelivery: {
                                isTagsDelivered: false,
                                isTagsPickup: false,
                            }
                        })}
                    />
                    <label htmlFor="eventTagsNo" className="form-label ml-2">No</label>
                </div>
            </div>

            {/* Tags Delivery Options */}
            <div className="flex gap-12">
                <label className="form-label">If yes choose:</label>
                <div className="flex items-center gap-4">
                    <input
                        type="checkbox"
                        id="tagsDelivered"
                        className="form-checkbox"
                        checked={data.tagsDelivery.isTagsDelivered}
                        onChange={(e) => handleTagsDeliveryChange("isTagsDelivered", e.target.checked)}
                        disabled={!data.wristTagsApplicable}
                    />
                    <label htmlFor="tagsDelivered" className="form-label ml-2">Tags Delivered</label>

                    <input
                        type="checkbox"
                        id="tagsPickup"
                        className="form-checkbox"
                        checked={data.tagsDelivery.isTagsPickup}
                        onChange={(e) => handleTagsDeliveryChange("isTagsPickup", e.target.checked)}
                        disabled={!data.wristTagsApplicable}
                    />
                    <label htmlFor="tagsPickup" className="form-label ml-2">Tags Pickup</label>
                </div>
            </div>

        <button
          className="primary-button mt-12 w-max ml-auto"
          onClick={() => handleSave()}
        >
          Save And Continue
        </button>
      </div>



      <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle className="text-center font-bold !font-[anton] text-[#fd9800]">Info</DialogTitle>
          <hr></hr>
          <DialogContent>
             <div className="gap-4 mb-3">
                <ul className="list-disc text-sm font-medium text-gray-600 pl-4">
                  <li>Student offer will be applicable to all the student profiles only.</li>
                  <li>Regular offer will be applicable to all the guest profiles.</li>
                  <li>If Regular offer is greater than the student offer then the student offer will also be set same as the regular offer.</li>
                  <li>By default the student offer will be set to 10%.</li>
                  <li>If Exclusive partner, the default student offer can be lowered to 8%.</li>
                  <li>Vendor can choose not willing to provide offers too.</li>
                </ul>
            </div>
          </DialogContent>
          <DialogActions>
            <Button onClick={()=>setOpen(false)} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>
    </>
  );
}

export default TicketDetails;
















