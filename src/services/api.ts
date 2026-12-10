import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL || 'http://localhost/foodexpress-api',headers:{'Content-Type':'application/json'},timeout:10000});
api.interceptors.request.use(c=>{const token=localStorage.getItem('token');if(token)c.headers.Authorization=`Bearer ${token}`;return c;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401 && !e.config?.url?.includes('login.php')){localStorage.removeItem('token');window.dispatchEvent(new Event('session-expired'));}return Promise.reject(e);});
export function errorMessage(e:unknown){return axios.isAxiosError(e)?e.response?.data?.message || 'No se pudo conectar con la API.': 'Ocurrió un error inesperado.';}
