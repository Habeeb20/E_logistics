import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080/api',
});

export const signup = async (data) => {
  return await api.post('/users/signup', data);
};

export const login = async (data) => {
  return await api.post('/users/login', data);
};



export const verify = async (data) => await api.post('/users/verify', data);

export const resendCode = async(data) => {
  await api.post('/user/resend-verification-code', data)
}
export default api;