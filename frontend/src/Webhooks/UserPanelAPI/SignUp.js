const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const Register = async (formData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
            body: JSON.stringify(formData)
        });

        const resultText = await response.text();
        const result = resultText ? JSON.parse(resultText) : {};

        if (!response.ok) {
            console.error('Error:', result);
            throw new Error(result.error?.description || result.error?.message || 'Registration failed, please try again.');
        }

        return result;
    } catch (error) {
        console.error('Error during registration:', String(error.message));
        throw error;
    }
};


// resend email logic
export const handleResendEmail = async (email) => {
    try {
        const response = await fetch(`${API_BASE_URL}/user/resend-email-verification?userEmail=${email}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
            },
        });

        const resultText = await response.text();
        const result = resultText ? JSON.parse(resultText) : {};

        if (response.ok) {
            return true;
        } else {
            throw new Error(result.error?.description || result.error?.message || 'Failed to send verification email.');
        }
    } catch (error) {
        console.error('Error during resend verification email:', String(error.message));
        throw error;
    }
};

// google oauth logic
export const GoogleOauth = async () => {
    try {
        window.location.href = `${API_BASE_URL}/auth/google`;
    } catch (error) {
        console.error('Error during Google OAuth:', error.message);
    }
};




