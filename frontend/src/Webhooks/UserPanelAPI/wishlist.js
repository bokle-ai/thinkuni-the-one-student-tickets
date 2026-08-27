const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { handleRefreshToken } from '../refreshToken';

export const addToWishlist = async (data) => {
    try {
        const response = await fetch(`${API_BASE_URL}/user/wishlist`, {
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
                    return addToWishlist(data);
                }
            }
            throw new Error(result.error?.description || result.error?.message || "Couldn't add to wishlist, please try again");
        }
        return result;

    } catch (error) {
        throw error;
    }
}


export const getWishList = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/user/wishlist`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getWishList();
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch wishlist, please try again");
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}


export const removeFromWishlist = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/user/wishlist/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return removeFromWishlist(id);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't remove from wishlist, please try again");
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}