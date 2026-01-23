import api from './api';
import { Client, ClientFilter } from '../types/client';

export const clientService = {
    /**
     * Get all clients with optional filtering
     */
    getClients: async (filters?: ClientFilter): Promise<Client[]> => {
        const response = await api.get('/clients', { params: filters });
        // Handling both { data: [...] } and directly returning [...]
        return response.data.data || response.data;
    },

    /**
     * Get a single client by ID
     */
    getClientById: async (id: string): Promise<Client> => {
        const response = await api.get(`/clients/${id}`);
        return response.data.data || response.data;
    },

    /**
     * Create a new client
     */
    createClient: async (clientData: Partial<Client>): Promise<Client> => {
        const response = await api.post('/clients', clientData);
        return response.data.data || response.data;
    },

    /**
     * Update an existing client
     */
    updateClient: async (id: string, updates: Partial<Client>): Promise<Client> => {
        const response = await api.patch(`/clients/${id}`, updates);
        return response.data.data || response.data;
    },

    /**
     * Delete a client
     */
    deleteClient: async (id: string): Promise<void> => {
        await api.delete(`/clients/${id}`);
    }
};

export default clientService;
