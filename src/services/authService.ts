import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

// Types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    user: {
        id: string;
        name: string;
        email: string;
    };
    accessToken: string;
    refreshToken: string;
}

// Auth Service
const authService = {
    /**
     * Login user
     */
    login: async (data: LoginRequest): Promise<AuthResponse> => {
        console.log("eta pugyo eta teataata")
        const response = await api.post<AuthResponse>('/auth/login', data);
        console.log("response",response)
        // Store tokens
        await AsyncStorage.setItem('accessToken', response.data.accessToken);
        // await AsyncStorage.setItem('refreshToken', response.data.refreshToken);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
const storedToken = await AsyncStorage.getItem('accessToken');
console.log('Stored Token:', storedToken);
        return response.data;
    },

    /**
     * Register new user
     */
    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/register', data);

        // Store tokens
        await AsyncStorage.setItem('accessToken', response.data.accessToken);
        await AsyncStorage.setItem('refreshToken', response.data.refreshToken);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));

        return response.data;
    },

    /**
     * Logout user
     */
    logout: async (): Promise<void> => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            // Ignore logout API errors
        }
        // Clear stored data
        await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'user']);
    },
};

export default authService;
