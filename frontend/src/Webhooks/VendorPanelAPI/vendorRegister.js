const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export async function vendorRegister(data) {
    try {
        const response = await fetch(`${API_BASE_URL}/vendor/vendor-lead`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("uuid")}`,
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error?.description || result.error?.message || "Couldn't submit form, please try again");
        }
        return result;

    } catch (error) {
        throw error;
    }
}