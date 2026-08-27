const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const handleRefreshToken = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/token/refresh`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                "accessToken": `${localStorage.getItem("uuid")}`,
                "refreshToken": `${localStorage.getItem("ruid")}`,
            }),
        });

        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error?.description || result.error?.message || "Couldn't refresh token, please try again");
        }

        localStorage.setItem("uuid", result.data.accessToken);
        localStorage.setItem("ruid", result.data.refreshToken);

        return true;
    } catch (error) {

        console.log("Token refresh failed:", error);
        return false;
    }
}
