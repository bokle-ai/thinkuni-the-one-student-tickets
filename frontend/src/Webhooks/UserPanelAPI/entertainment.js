import { handleRefreshToken } from '../refreshToken';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


//GET EVENTS
export const getProductsEntertainment = async (page, filterBy, limit, status) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event?page=${page}&eventTag=${filterBy}&limit=${limit}&status=${status}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getProductsEntertainment(page, filterBy, limit, status);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch products, please try again");
        }

        return await response.json();


    } catch (error) {
        throw error.message || "Couldn't fetch products, please try again";
    }
};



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