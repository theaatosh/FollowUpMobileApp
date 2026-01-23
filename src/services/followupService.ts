import api from './api';
import { FollowUp } from '../types/followup';

/**
 * FollowUp API service
 */

export const followupService = {
    /**
     * Get today's followups
     */
    getTodayFollowups: async (): Promise<FollowUp[]> => {
        const response = await api.get('/followups/today');
        return response.data.data || response.data;
    },

    /**
     * Get overdue followups (past due date)
     */
    getOverdueFollowups: async (): Promise<FollowUp[]> => {
        const response = await api.get('/followups/overdue');
        return response.data.data || response.data;
    },

    /**
     * Mark a followup as done
     */
    markAsDone: async (id: string): Promise<FollowUp> => {
        const response = await api.patch(`/followups/${id}/complete`);
        return response.data.data || response.data;
    },

    /**
     * Get all followups with optional filters
     */
    getFollowups: async (params?: { status?: string; date?: string }): Promise<FollowUp[]> => {
        const response = await api.get('/followups', { params });
        return response.data.data || response.data;
    },
};

export default followupService;
