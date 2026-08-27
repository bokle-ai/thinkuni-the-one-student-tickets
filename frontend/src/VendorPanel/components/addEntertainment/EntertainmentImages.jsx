import { useState, useEffect } from "react";
import { Snackbar, Alert } from '@mui/material';
import { TfiGallery } from "react-icons/tfi";

function EntertainmentImages({ data, setData }) {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  
  const [imageData, setImageData] = useState({
    featuredImage: data.featuredImage || null,
    thumbnail: data.thumbnail || null,
    gallery: Array.isArray(data.gallery) ? data.gallery : [],
    layoutChart: data.layoutChart || null,
    eventVideo: data.eventVideo || "",
  });

  useEffect(() => {
    if (data) {
      setImageData(prevData => ({
        featuredImage: data.featuredImage || prevData.featuredImage,
        thumbnail: data.thumbnail || prevData.thumbnail,
        gallery: Array.isArray(data.gallery) ? data.gallery : prevData.gallery,
        layoutChart: data.layoutChart || prevData.layoutChart,
        eventVideo: data.eventVideo || prevData.eventVideo,
      }));
    }
  }, [data]);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setImageData((prev) => {
      if (type === "gallery") {
        return {
          ...prev,
          gallery: [...prev.gallery, ...files],
        };
      } else {
        return {
          ...prev,
          [type]: files[0], // Store File object
        };
      }
    });
  };

  const removeImage = (type, index = null) => {
    setImageData((prev) => {
      if (type === "gallery" && index !== null) {
        return {
          ...prev,
          gallery: prev.gallery.filter((_, i) => i !== index),
        };
      } else {
        return {
          ...prev,
          [type]: null,
        };
      }
    });
  };
  
  const handleChange = (e) => {
    const { id, value } = e.target;
    setImageData(prevData => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    if (validate()) {
      setSuccess(true);
      setData({
        ...data,
        featuredImage: imageData.featuredImage,
        thumbnail: imageData.thumbnail,
        gallery: imageData.gallery,
        layoutChart: imageData.layoutChart,
        eventVideo: imageData.eventVideo,
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!imageData.featuredImage) {
      newErrors.featuredImage = "Please upload feature image";
    }
    if (!imageData.thumbnail) {
      newErrors.thumbnail = "Please upload thumbnail image";
    }
    if(imageData.featuredImage && imageData.featuredImage.size > 3 * 1024 * 1024) {
      newErrors.featuredImage = "Featured Image size exceeds 3MB";
    }
    if(imageData.thumbnail && imageData.thumbnail.size > 3 * 1024 * 1024) {
      newErrors.thumbnail = "Thumbnail size exceeds 3MB";
    }
    if (imageData.gallery.some(file => file.size > 3 * 1024 * 1024)) {
      newErrors.gallery = "In Gallery one or more files exceed 3MB";
    }
    if (imageData.layoutChart && imageData.layoutChart.size > 3 * 1024 * 1024) {
      newErrors.layoutChart = "Layout Chart size exceeds 3MB";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const DynamicSnackbar = ({ errors, setErrors }) => {
    return Object.entries(errors).map(([key, message]) => (
      message && (
        <Snackbar
          key={key}
          open={Boolean(message)}
          autoHideDuration={4000}
          onClose={() => setErrors(prev => ({ ...prev, [key]: '' }))}
        >
          <Alert
            onClose={() => setErrors(prev => ({ ...prev, [key]: '' }))}
            severity="error"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      )
    ));
  };


  const ImageUploadSection = ({ title, type, description, required }) => (
    <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title} {required && <span className="text-red-500">*</span>}</h3>
      </div>
      {description && <p className="text-gray-600 text-sm mb-4">{description}</p>}
      
      <div className="mb-4">
        <label htmlFor={`upload-${type}`} className="cursor-pointer bg-orange-50 hover:bg-orange-100 text-orange-600 px-4 py-2 rounded-md border border-orange-200 flex items-center justify-center w-full transition duration-300">
        <TfiGallery className="mr-3" />
        {type === "gallery" ? "Add Images" : "Choose File"}
        </label>
        <input 
          id={`upload-${type}`}
          type="file" 
          accept="image/*" 
          onChange={(e) => handleFileChange(e, type)} 
          className="hidden"
          multiple={type === "gallery"}
        />
      </div>
      

      {type !== "gallery" ? (
        imageData[type] && (
          <div className="mt-4 relative group">
            <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
              {typeof imageData[type] === "string" ? (
                <img src={imageData[type]} alt={`${title} preview`} className="w-full h-48 object-contain" />
              ) : (
                <img src={URL.createObjectURL(imageData[type])} alt={`${title} preview`} className="w-full h-48 object-contain" />
              )}
              <button 
                onClick={() => removeImage(type)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>
        )
      ) : (
        imageData.gallery.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {imageData.gallery.map((img, index) => (
              <div key={index} className="relative group rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                {typeof img === "string" ? (
                  <img src={img} alt={`Gallery ${index}`} className="w-full h-32 object-cover" />
                ) : (
                  <img src={URL.createObjectURL(img)} alt={`Gallery ${index}`} className="w-full h-32 object-cover" />
                )}
                <button 
                  onClick={() => removeImage("gallery", index)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );

  return (
    <div id="entertainment-images" className="w-full py-8 px-4 md:px-16 bg-gray-50">
      <DynamicSnackbar errors={errors} setErrors={setErrors} />
      {
        success && (
          <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
            <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: '100%' }}>
              Data Saved Successfully, please move on to next tab
            </Alert>
          </Snackbar>
        )
      }

      <div className="max-w-5xl mx-auto">      
        <div className="space-y-6">
          <ImageUploadSection 
            title="Featured Image" 
            type="featuredImage" 
            description="This will be displayed as the main image. Recommended size: 1200x800px. Max file size: 3mb"
            required={true} 
          />

          <ImageUploadSection 
            title="Thumbnail Image" 
            type="thumbnail" 
            description="This will be used in listings and search results. Recommended size: 600x400px. Max file size: 3mb"
            required={true} 
          />

          <ImageUploadSection 
            title="Gallery Images" 
            type="gallery" 
            description="Add multiple images to showcase your event or venue. Recommended size: 1200x800px. Max file size: 3mb/image"
            required={false} 
          />

          <ImageUploadSection 
            title="Layout Chart" 
            type="layoutChart" 
            description="Upload a seating or venue layout chart if applicable. Recommended size: 1200x800px. Max file size: 3mb"
            required={false} 
          />

          <div className="p-6 border border-gray-200 rounded-lg bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Event Video Link</h3>
            <p className="text-gray-600 text-sm mb-4">Add a link to your event video from YouTube or Google Drive.</p>
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
              <div className="px-3 py-2 bg-gray-100 border-r border-gray-300">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
              </div>
              <input
                type="text"
                id="eventVideo"
                placeholder="Paste YouTube or Drive link here"
                value={imageData.eventVideo || ""}
                onChange={handleChange}
                className="py-2 px-3 w-full outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <button className="primary-button w-max ml-auto" onClick={handleSubmit}>
            Save And Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default EntertainmentImages;

