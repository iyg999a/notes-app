import api from "./api";

export const registerUser = async (userData) =>{
    const response = await api.post('/auth/register', userData);

    return response.data;
}

export const loginUser = async (userData) =>{
    const response = await api.post('/auth/login', userData);

    return response.data;
}

export const logoutUser = async (userData) =>{
    const response = await api.post('/auth/logout', userData);

    return response.data;
}

export const getProfile = async () => {
    const response = await api.get(`/auth/getUserDetails`)

    return response.data;
}

export const editProfile = async (userData) => {
    const response = await api.patch(`/auth/EditUserDetails`, userData);

    return response.data;
}

export const googleLogin = () => {
    const apiBase = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');
    window.location.href = `${apiBase}/auth/google`;
};