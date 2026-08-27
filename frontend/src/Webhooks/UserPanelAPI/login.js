const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { handleRefreshToken } from "../refreshToken";


export const Login = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("uuid")}`,
      },
      body: JSON.stringify(formData),
    });

    const resultText = await response.text();
    const result = resultText ? JSON.parse(resultText) : {};

    if (!response.ok) {
      console.error("Error:", result);
      throw new Error(
        result.error?.description || result.error?.message || "Login failed, please try again."
      );
    }

    return result;
  } catch (error) {
    console.error("Error during registration:", String(error.message));
    throw error;
  }
};


//google oauth signin
export const GoogleOauth = async () => {
  try {
    window.location.href = `${API_BASE_URL}/auth/google`;
  } catch (error) {
    console.error('Error during Google OAuth:', error.message);
  }
};


//forgot password
export const forgotPassword = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/forget-password?email=${email}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
      },
    });

    const resultText = await response.text();
    const result = resultText ? JSON.parse(resultText) : {};

    if (!response.ok) {
      if (response.status == 401) {
        const refreshed = await handleRefreshToken();
        if (refreshed) {
          return forgotPassword(email);
        }
      }
      console.error("Error:", result);
      throw new Error(
        result.error?.description || result.error?.message || "Login failed, please try again."
      );
    }

    return result;


  } catch (error) {
    console.error('Error during resend verification email:', String(error.message));
    throw error;
  }
}


export const changePassword = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
      },
      body: JSON.stringify(data)
    });

    const resultText = await response.text();
    const result = resultText ? JSON.parse(resultText) : {};

    if (!response.ok) {
      if (response.status == 401) {
        const refreshed = await handleRefreshToken();
        if (refreshed) {
          return changePassword(data);
        }
      }
      console.error("Error:", result);
      throw new Error(
        result.error?.description || result.error?.message || "Login failed, please try again."
      );
    }

    return result;

  } catch (error) {
    console.error('Error during change password:', String(error.message));
    throw error;
  }
}



export const change_Password = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/change-password`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('uuid')}`,
      },
    });

    const resultText = await response.text();
    const result = resultText ? JSON.parse(resultText) : {};

    if (!response.ok) {
      if (response.status == 401) {
        const refreshed = await handleRefreshToken();
        if (refreshed) {
          return change_Password();
        }
      }
      console.error("Error:", result);
      throw new Error(
        result.error?.description || result.error?.message || "Login failed, please try again."
      );
    }

    return result;
  } catch (error) {
    console.error('Error during change password:', String(error.message));
    throw error;
  }
}


