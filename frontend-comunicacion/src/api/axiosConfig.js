import axios from "axios";

// instancia configurada
const apiClient = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de petición - agregar token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("Error en petición:", error);
    return Promise.reject(error);
  }
);

// Interceptor de respuesta - manejo centralizado de errores
apiClient.interceptors.response.use(
  (response) => {
    return response.data; // Retornar solo data
  },
  (error) => {
    // Token expirado o inválido
    if (error.response?.status === 401) {
      if (error.config.url !== "/auth/login") {
        // solo redirigir si no es el endpoint de login
        localStorage.removeItem("authToken");
        window.location.href = "/login";
      }
    }

    // Error del servidor
    if (error.response?.status >= 500) {
      console.error("Error del servidor:", error.response.data);
    }

    // Error de red
    if (error.code === "ECONNABORTED" || error.message === "Network Error") {
      console.error("Error de conexión");
    }

    return Promise.reject(error);
  }
);

export default apiClient;
