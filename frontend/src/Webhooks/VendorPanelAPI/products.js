const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { handleRefreshToken } from '../refreshToken';


export const getProductsEntertainment = async (page, filter, limit) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event/vendor?page=${page}&status=${filter}&limit=${limit}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getProductsEntertainment(page, filter, limit);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch products, please try again");
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};


export const deleteEvent = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/event/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return deleteEvent(id);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't delete event, please try again");
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
};
