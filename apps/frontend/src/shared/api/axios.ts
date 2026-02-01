import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL as string) || 'http://localhost:3000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // ⚠️ IMPORTANTE para CORS con cookies
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log en desarrollo
    if (import.meta.env.DEV) {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    }
    
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Log en desarrollo
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    // Log de error
    console.error('[API Response Error]', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      url: error.config?.url,
    });
    
    // Manejo de errores de red (sin respuesta del servidor)
    if (!error.response) {
      console.error('[Network Error] No se pudo conectar con el servidor');
      toast.error('No se pudo conectar con el servidor. Verifica tu conexión.');
      return Promise.reject({
        message: 'Error de red: No se pudo conectar con el servidor',
        code: 'NETWORK_ERROR',
      });
    }
    
    const isAuthEndpoint = error.config?.url?.includes('/auth/');
    
    // Manejo de 401 (No autenticado)
    if (error.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
      toast.error('Sesión expirada. Por favor inicia sesión nuevamente.');
    } 
    // Manejo de 403 (No autorizado)
    else if (error.response?.status === 403) {
      toast.error('No tienes permisos para realizar esta acción.');
    }
    // Manejo de 404 (No encontrado)
    else if (error.response?.status === 404) {
      if (!isAuthEndpoint) {
        toast.error('Recurso no encontrado.');
      }
    }
    // Manejo de 500 (Error del servidor)
    else if (error.response?.status === 500) {
      toast.error('Error interno del servidor. Por favor, intenta más tarde.');
    }
    // Otros errores
    else if (error.response?.data?.message && !isAuthEndpoint) {
      toast.error(error.response.data.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;
