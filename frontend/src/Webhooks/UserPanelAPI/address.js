import { handleRefreshToken } from '../refreshToken';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;



export async function createAddress(data) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
            body: JSON.stringify(data),
        });

        const result = await response.json;
        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return createAddress(data);
                }
            }
            throw new Error(result.error?.description || result.error?.message || "Couldn't create address, please try again.");
        }
        return result;
    }
    catch (error) {
        console.error('Error creating address:', error);
        throw new Error(error.message || "An error occurred while creating the address.");
    }
}


export async function getAddresses() {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });
        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getAddresses();
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch addresses, please try again.");
        }
        return await response.json();
    }
    catch (error) {
        console.error('Error fetching addresses:', error);
        throw new Error(error.message || "An error occurred while fetching addresses.");
    }
}


export async function getAddressById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });
        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return getAddressById(id);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't fetch address, please try again.");
        }
        return await response.json();
    }
    catch (error) {
        console.error('Error fetching address:', error);
        throw new Error(error.message || "An error occurred while fetching the address.");
    }
}

export async function deleteAddress(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });
        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return deleteAddress(id);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't delete address, please try again.");
        }
        return await response.json();
    }
    catch (error) {
        console.error('Error deleting address:', error);
        throw new Error(error.message || "An error occurred while deleting the address.");
    }
}


export async function updateAddress(id, data) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
            body: JSON.stringify({
                flatNumber: data.flatNumber,
                addressLine1: data.addressLine1,
                addressLine2: data.addressLine2,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
            }),
        });
        if (!response.ok) {
            if (response.status === 401) {
                const refreshed = await handleRefreshToken();
                if (refreshed) {
                    return updateAddress(id, data);
                }
            }
            const errorData = await response.json();
            throw new Error(errorData.error?.description || errorData.error?.message || "Couldn't update address, please try again.");
        }
        return await response.json();
    }
    catch (error) {
        console.error('Error updating address:', error);
        throw new Error(error.message || "An error occurred while updating the address.");
    }
}