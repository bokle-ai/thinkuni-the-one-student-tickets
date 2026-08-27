const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { handleRefreshToken } from '../refreshToken';


const getUnixTimestamp = (time, date) => {
    if (!time) return null;
    const [hours, minutes] = time.split(":").map(Number);
    const dateTime = new Date(date);
    dateTime.setUTCHours(hours, minutes, 0, 0);
    return Math.floor(dateTime.getTime() / 1000);
};


export const datahandle = async (eventData) => {
    const eventDataCopy = structuredClone(eventData);

    const startDate = new Date(eventDataCopy.eventDate.startDate);
    const endDate = new Date(eventDataCopy.eventDate.endDate);
    const eventDeadline = new Date(eventDataCopy.eventDeadline);
    const startTime = getUnixTimestamp(eventDataCopy.eventTime.startTime, startDate);
    const endTime = getUnixTimestamp(eventDataCopy.eventTime.endTime, startDate);

    let featuredImage = "";
    let thumbnail = "";
    let layoutChart = "";
    let gallery = [];

    const uploadFile = async (file, isMultiple = false) => {
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch(`${API_BASE_URL}/upload/`, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
                },
                body: formData,
            });

            if (!response.ok) {
                if (response.status === 401) {
                    const refreshed = await handleRefreshToken();
                    if (refreshed) {
                        return uploadFile(file, isMultiple = false);
                    }
                }
                throw new Error("Upload failed");
            }

            const data = await response.json();
            if (isMultiple) {
                return data?.data || [];
            } else {
                return data?.data?.[0] || "";
            }
        } catch (error) {
            console.error("Upload error:", error);
            throw error;
        }
    };


    if (eventDataCopy.featuredImage) {
        featuredImage = await uploadFile(eventDataCopy.featuredImage, false);
    }


    if (eventDataCopy.thumbnail) {
        thumbnail = await uploadFile(eventDataCopy.thumbnail, false);
    }


    if (eventDataCopy.layoutChart) {
        layoutChart = await uploadFile(eventDataCopy.layoutChart, false);
    }


    if (eventDataCopy.gallery && eventDataCopy.gallery.length > 0) {
        const galleryUploads = await Promise.all(
            eventData.gallery.map((image) => uploadFile(image, true))
        );
        gallery = galleryUploads.filter(Boolean).flat();
    }

    eventDataCopy.featuredImage = featuredImage;
    eventDataCopy.thumbnail = thumbnail;
    eventDataCopy.layoutChart = layoutChart;
    eventDataCopy.gallery = gallery;
    eventDataCopy.eventDate.startDate = startDate;
    eventDataCopy.eventDate.endDate = endDate;
    eventDataCopy.eventDeadline = eventDeadline;
    eventDataCopy.eventTime.startTime = startTime;
    eventDataCopy.eventTime.endTime = endTime;


    await addEntertainment(eventDataCopy);

};


export const addEntertainment = async (data) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event/create-event`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return addEntertainment(data);
                }
            }
            throw new Error(result.error?.description || result.error?.message || "Couldn't create your event, please try again.");
        }
        return result;

    } catch (error) {
        throw error;
    }

}


//UPDATE EVENT

export const getEventById = async (eventId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event/${eventId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getEventById(eventId);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch event, please try again");
        }

        const fetchedData = structuredClone(await response.json()).data;


        const filteredData = {
            eventName: fetchedData.eventName || "",
            eventID: fetchedData.eventID || "",
            eventTag: fetchedData.eventTag || [],
            eventLocation: {
                place: fetchedData.eventLocation?.place || "",
                latitude: fetchedData.eventLocation?.latitude || "",
                longitude: fetchedData.eventLocation?.longitude || "",
                address: fetchedData.eventLocation?.address || "",
                venueNotDecided: fetchedData.eventLocation?.venueNotDecided || false,
            },
            eventDate: {
                startDate: fetchedData.eventDate?.startDate
                    ? new Date(fetchedData.eventDate.startDate).toISOString().split("T")[0]
                    : "",
                endDate: fetchedData.eventDate?.endDate
                    ? new Date(fetchedData.eventDate.endDate).toISOString().split("T")[0]
                    : "",
            },
            eventTime: {
                startTime: fetchedData.eventTime?.startTime
                    ? new Date(fetchedData.eventTime.startTime * 1000).toISOString().split("T")[1].slice(0, 8)
                    : "",
                endTime: fetchedData.eventTime?.endTime
                    ? new Date(fetchedData.eventTime.endTime * 1000).toISOString().split("T")[1].slice(0, 8)
                    : "",
            },
            eventDeadline: fetchedData.eventDeadline
                ? new Date(fetchedData.eventDeadline).toISOString().split("T")[0]
                : "",
            description: fetchedData.description || "",
            ticketTypes: fetchedData.ticketTypes?.map(ticket => ({
                id: ticket.id || 1,
                type: ticket.type || "",
                price: ticket.price || "",
                quantity: ticket.quantity || "",
                description: ticket.description || "",
                studentPrice: ticket.studentPrice || 0,
                offerPrice: ticket.offerPrice || 0,
            })) || [],
            isOfferProvided: fetchedData.isOfferProvided ?? true,
            offers: {
                studentOffer: fetchedData.offers?.studentOffer ?? 10,
                offer: fetchedData.offers?.offer ?? 0,
            },
            isExclusivePartner: fetchedData.isExclusivePartner ?? null,
            wristTagsApplicable: fetchedData.wristTagsApplicable ?? null,
            tagsDelivery: {
                isTagsPickup: fetchedData.tagsDelivery?.isTagsPickup ?? false,
                isTagsDelivered: fetchedData.tagsDelivery?.isTagsDelivered ?? false,
            },
            featuredImage: fetchedData.featuredImage ?? null,
            thumbnail: fetchedData.thumbnail ?? null,
            gallery: fetchedData.gallery || [],
            layoutChart: fetchedData.layoutChart ?? null,
            eventVideo: fetchedData.eventVideo || "",
            languages: fetchedData.languages || [],
            isOpenEvent: fetchedData.isOpenEvent ?? null,
            rules: fetchedData.rules?.map(rule => ({
                label: rule.label || "",
                value: rule.value || "",
            })) || [
                    { label: "Kids Friendly", value: "" },
                    { label: "Pet Friendly", value: "" },
                ],
            termsAndConditions: fetchedData.termsAndConditions || [],
            faq: fetchedData.faq?.map(q => ({
                question: q.question || "",
                answer: q.answer || "",
            })) || [],
            aboutOrganizer: fetchedData.aboutOrganizer || "",
            eventStatus: fetchedData.eventStatus || "",
        };

        return { data: filteredData };

    } catch (error) {
        console.error("Error fetching event:", error);
        throw error;
    }
};



export const putDataHandle = async (eventData, id) => {
    const eventDataCopy = structuredClone(eventData);

    const startDate = new Date(eventDataCopy.eventDate.startDate);
    const endDate = new Date(eventDataCopy.eventDate.endDate);
    const eventDeadline = new Date(eventDataCopy.eventDeadline);
    const startTime = getUnixTimestamp(eventDataCopy.eventTime.startTime, startDate);
    const endTime = getUnixTimestamp(eventDataCopy.eventTime.endTime, startDate);

    let featuredImage = eventDataCopy.featuredImage;
    let thumbnail = eventDataCopy.thumbnail;
    let layoutChart = eventDataCopy.layoutChart;
    let gallery = eventDataCopy.gallery;

    const uploadFile = async (file, isMultiple = false) => {
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch(`${API_BASE_URL}/upload/`, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
                },
                body: formData,
            });

            if (!response.ok) {
                if (response.status === 401) {
                    const refreshed = await handleRefreshToken();
                    if (refreshed) {
                        return uploadFile(file, isMultiple = false);
                    }
                }
                throw new Error("File upload failed");
            }

            const data = await response.json();
            if (isMultiple) {
                return data?.data || [];
            } else {
                return data?.data?.[0] || "";
            }
        } catch (error) {
            console.error("Upload error:", error);
            throw error;
        }
    };


    if (eventDataCopy.featuredImage && typeof (eventDataCopy.featuredImage) !== "string") {
        featuredImage = await uploadFile(eventDataCopy.featuredImage, false);
    }


    if (eventDataCopy.thumbnail && typeof (eventDataCopy.thumbnail) !== "string") {
        thumbnail = await uploadFile(eventDataCopy.thumbnail, false);
    }


    if (eventDataCopy.layoutChart && typeof (eventDataCopy.layoutChart) !== "string") {
        layoutChart = await uploadFile(eventDataCopy.layoutChart, false);
    }


    if (eventDataCopy.gallery && eventDataCopy.gallery.length > 0) {
        const galleryUploads = await Promise.all(
            eventData.gallery.map(async (image, index) => {
                if (typeof image !== "string") {
                    return await uploadFile(image, true);
                }
                return image;
            })
        );

        gallery = galleryUploads.flat();
    }

    eventDataCopy.featuredImage = featuredImage;
    eventDataCopy.thumbnail = thumbnail;
    eventDataCopy.layoutChart = layoutChart;
    eventDataCopy.gallery = gallery;
    eventDataCopy.eventDate.startDate = startDate;
    eventDataCopy.eventDate.endDate = endDate;
    eventDataCopy.eventDeadline = eventDeadline;
    eventDataCopy.eventTime.startTime = startTime;
    eventDataCopy.eventTime.endTime = endTime;


    await updateEntertainment(eventDataCopy, id);

};

export const updateEntertainment = async (data, id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();


        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return updateEntertainment(data, id);
                }
            }
            throw new Error(result.error?.description || result.error?.message || "Couldn't create your event, please try again.");
        }
        return result;

    } catch (error) {
        throw error;
    }

}

