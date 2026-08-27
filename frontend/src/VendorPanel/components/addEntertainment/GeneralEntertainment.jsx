import { useState,useRef,useEffect } from 'react';
import { Snackbar, Alert } from '@mui/material';
import { TbTriangleInverted } from "react-icons/tb";

const GeneralEntertainment = ({ data, setData }) => {
  const [errors, setErrors] = useState({});
  const [success , setSuccess]=useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  const dropdownRef = useRef(null);


  const eventCategories = {
    "Arts & Culture": ["Theatre", "Musical", "Comedy Show", "Dance Performance", "Art Exhibition", "Poetry & Spoken Word", "Museum Tour", "Cultural Festival"],
    "Music & Concerts": ["Live Concert", "DJ Night", "Music Festival", "Open Mic", "Karaoke Night", "Orchestra", "Jazz Night", "Rock & Metal", "EDM & Techno", "Hip-Hop & Rap"],
    "Movies & Screenings": ["Movie Premiere", "Film Festival", "Outdoor Cinema", "Short Films", "Documentary Screening"],
    "Sports & Fitness": ["Live Match Screening", "Marathon & Runs", "Yoga & Wellness", "Zumba & Dance Workout", "Adventure Sports", "E-sports Tournament"],
    "Gaming & Esports": ["LAN Party", "Online Gaming Tournament", "VR Gaming Event", "Board Games Night", "Arcade & Retro Gaming"],
    "Workshops & Learning": ["Acting Workshop", "Music Masterclass", "Photography Workshop", "Creative Writing", "Filmmaking", "Dance Workshop"],
    "Food & Drinks": ["Food Festival", "Wine & Beer Tasting", "Cooking Classes", "Street Food Carnival", "Bar Crawl"],
    "Fairs & Festivals": ["Seasonal Fair", "Comic Con", "Anime & Cosplay", "Carnival", "Christmas Market"],
    "Meetups & Socials": ["Speed Dating", "Networking Event", "Alumni Meet", "Book Club"],
    "Special Events & Nightlife": ["New Year Party", "Halloween Bash", "Valentine's Special", "Club Night", "Theme Party"],
    "Science & Tech": ["Tech Expo", "AI & Robotics Showcase", "Hackathon", "Astronomy Night"]
};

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

  const validate = () => {
    const newErrors = {};
    if (!data.eventName) newErrors.eventName = 'Event Name is required';
    if (!data.eventID) newErrors.eventId = 'Event Id is required';
    if (data.eventTag.length === 0) newErrors.eventTag = 'Event Tags are required';
    if (!data.eventLocation.venueNotDecided) {
      if (!data.eventLocation.place) newErrors.place = 'Place is required';
      if (!data.eventLocation.address) newErrors.fullAddress = 'Full Address is required';
    }
    if (!data.eventDate.startDate) newErrors.eventStartDate = 'Event Start Date is required';
    if (!data.eventDate.endDate) newErrors.eventEndDate = 'Event End Date is required';
    if (!data.eventTime.startTime) newErrors.eventStartTime = 'Event Start Time is required';
    if (!data.eventDeadline) newErrors.eventDeadline = 'Event Deadline is required';
    if (!data.description) newErrors.description = 'Event Description is required';

    const today = new Date();
    if (new Date(data.eventDate.startDate) < today) newErrors.startDate = 'Event Start Date should be a future date';
    if (new Date(data.eventDate.startDate) > new Date(data.eventDate.endDate)) newErrors.eventEndDate = 'Event End Date should be after Start Date';
    const isTimeBefore = (startTime, endTime) => {
      const [startHour, startMinute] = startTime.split(':').map(Number);
      const [endHour, endMinute] = endTime.split(':').map(Number);
      
      const startTotalMinutes = startHour * 60 + startMinute;
      const endTotalMinutes = endHour * 60 + endMinute;
  
      return startTotalMinutes < endTotalMinutes;
  };
    if (data.eventTime.startTime && data.eventTime.endTime && !isTimeBefore(data.eventTime.startTime, data.eventTime.endTime)) newErrors.eventStartTime = 'Event Start Time should be before End Time';
    if (new Date(data.eventDeadline).getTime() < today.getTime()) {
        newErrors.eventDeadline = 'Event Deadline cannot be in the past';
    } else if (new Date(data.eventDeadline).getTime() >= new Date(data.eventDate.startDate).getTime()) {
        newErrors.eventDeadline = 'Event Deadline must be before the Event Start Date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const toggleDropdown = () => setIsOpen(!isOpen);

  const toggleCategory = (category) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  const handleOptionChange = (category, option) => {
    setData((prev) => {
      let updatedTags = [...prev.eventTag];

      // Extract currently selected options (excluding categories)
      const selectedOptions = updatedTags.filter(item =>
          Object.values(eventCategories).flat().includes(item)
      );

      // If the option is already selected, remove it
      if (updatedTags.includes(option)) {
          updatedTags = updatedTags.filter(item => item !== option);
      } else {
          // Allow adding only if less than 3 options are selected
          if (selectedOptions.length >= 3) return prev;

          updatedTags.push(option);
      }

      // Ensure the category is added first if at least one of its options is selected
      if (!updatedTags.includes(category)) {
          updatedTags = [category, ...updatedTags];
      } else {
          // Remove the category if no more options from it are selected
          const anyRemainingOptions = eventCategories[category].some(opt => updatedTags.includes(opt));
          if (!anyRemainingOptions) {
              updatedTags = updatedTags.filter(item => item !== category);
          }
      }

      return { ...prev, eventTag: updatedTags };
    });
  };

  
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
      setOpenCategory(null);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);


  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    
    if (id === 'venueNotDecided') {
      setData((prevData) => ({
        ...prevData,
        eventLocation: {
          place : '',
          address: '',
          latitude: '',
          longitude: '',
          venueNotDecided: checked,
        },
      }));
      return;
    }
    
    // Handle nested properties
    if (['eventName', 'eventID', 'description'].includes(id)) {
      setData({ ...data, [id]: value });
    } 
    else if (['place', 'latitude', 'longitude', 'address', ].includes(id)) {
      setData({
        ...data,
        eventLocation: {
          ...data.eventLocation,
          [id]: value
        }
      });
    }
    else if (['startDate', 'endDate'].includes(id)) {

      setData({
        ...data,
        eventDate: {
          ...data.eventDate,
          [id]: value,

        }
      });
    }
    else if (['startTime', 'endTime'].includes(id)) {

      setData({
        ...data,
        eventTime: {
          ...data.eventTime,
          [id]: value,
        }
      });
    }

    else if (id === 'eventDeadline') {
      setData({ ...data, eventDeadline: value });
          
    }
  };
  
  const handleSubmit = () => {
    if (validate()) {
      setSuccess(true);
    }
  };



  return (
    <div id="general-entertainment" className="w-full py-8 px-16 flex flex-col gap-6">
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


      <div className="form-group">
        <input
          type="text"
          id="eventName"
          placeholder="Event Name *"
          className="form-control"
          value={data.eventName}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          id="eventID"
          placeholder="Event Id *"
          className="form-control"
          value={data.eventID}
          onChange={handleChange}
        />
      </div>

      <div className="relative w-64 form-group" ref={dropdownRef}>
        <button 
          onClick={toggleDropdown} 
          className="form-control text-left">
          {data.eventTag.length ? data.eventTag.join(", ") : "Select Event Tags *"}
        </button>
        {isOpen && (
          <div className="absolute left-0 mt-2  w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-h-60 overflow-auto">
          {Object.entries(eventCategories).map(([category, options]) => (
              <div key={category}>
                <button
                    onClick={() => toggleCategory(category)}
                    className="w-full text-left mt-2 p-2 bg-gray-200 rounded focus:outline-none flex justify-between">
                    {category} <TbTriangleInverted className='w-2 h-2 mt-1'/>
                </button>
                {openCategory === category && (
                  <ul className="pl-4">
                    {options.map((option) => (
                        <li key={option}>
                            <label className="flex items-center space-x-2 p-2 hover:bg-gray-100 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={data.eventTag.includes(option)} 
                                    onChange={() => handleOptionChange(category, option)} 
                                />
                                {option}
                            </label>
                        </li>
                    ))}
                  </ul>
                )}
              </div>
              ))}
          </div>
        )}
        </div>

      <div className="form-group">
        <input
          type="text"
          id="place"
          placeholder="Event Location"
          className="form-control"
          value={data.eventLocation.place}
          onChange={handleChange}
          disabled={data.eventLocation.venueNotDecided}
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          id="address"
          placeholder="Location full address"
          className="form-control"
          value={data.eventLocation.address}
          onChange={handleChange}
          disabled={data.eventLocation.venueNotDecided}
        />
      </div>

      <div className="flex items-center justify-around gap-8">
        <div className="form-group">
          <input
            type="text"
            id="latitude"
            placeholder="Latitude"
            className="form-control"
            value={data.eventLocation.latitude || ''}
            onChange={handleChange}
            disabled={data.eventLocation.venueNotDecided}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="longitude"
            placeholder="Longitude"
            className="form-control"
            value={data.eventLocation.longitude || ''}
            onChange={handleChange}
            disabled={data.eventLocation.venueNotDecided}
          />
        </div>
      </div>
      <div className="ml-2 flex items-center gap-4">
        <input
          type="checkbox"
          id="venueNotDecided"
          className="form-checkbox"
          checked={data.eventLocation.venueNotDecided}
          onChange={handleChange}
        />
        <label htmlFor="venueNotDecided" className="form-label ml-2">
          Venue not decided
        </label>
      </div>

      <div className="form-group mt-12">
        <label htmlFor="eventStartDate" className="form-label w-1/2">
          Event Start Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="startDate"
          placeholder="Event Date"
          className="form-control w-1/2"
          value={data.eventDate.startDate}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="eventEndDate" className="form-label w-1/2">
          Event End Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="endDate"
          placeholder="Event Date"
          className="form-control w-1/2"
          value={data.eventDate.endDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="eventStartTime" className="form-label w-1/2">
          Event Start Time <span className="text-red-500">*</span>
        </label>
        <input
          type="time"
          id="startTime"
          placeholder="Event Time"
          className="form-control w-1/2"
          value={data.eventTime.startTime}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="eventEndTime" className="form-label w-1/2">
          Event End Time <span className="text-red-500">*</span>
        </label>
        <input
          type="time"
          id="endTime"
          placeholder="Event Time"
          className="form-control w-1/2"
          value={data.eventTime.endTime}
          onChange={handleChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="eventDeadline" className="form-label w-1/2">
          Reg. Deadline <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="eventDeadline"
          placeholder="Event Deadline"
          className="form-control w-1/2"
          value={data.eventDeadline}
          onChange={handleChange}
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-12">
        <label htmlFor="description" className="form-label">
          Event Description <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          id="description"
          className="form-control"
          rows={5}
          value={data.description}
          onChange={handleChange}
        ></textarea>
      </div>
      <button className="primary-button mt-12 w-max ml-auto" onClick={handleSubmit}>
        Save And Continue
      </button>
    </div>
  );
};

export default GeneralEntertainment;



