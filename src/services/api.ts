import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API Base URL - Update this with your backend URL
const API_BASE_URL = __DEV__
    ? 'http://10.0.2.2:3000/api/v1' // Android emulator (use localhost for iOS)
    : 'https://your-production-api.com/api/v1';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - adds auth token to requests
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handles errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Handle 401 unauthorized - clear tokens
        if (error.response?.status === 401) {
            await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
            // You can emit an event here to navigate to login
        }

        // Return a clean error message
        const message = error.response?.data?.message || error.message || 'Something went wrong';
        return Promise.reject({ message, status: error.response?.status });
    }
);

export default api;
