import api from './api';

export interface UserSettings {
    notificationsEnabled: boolean;
    reminderOffset: number; // minutes before scheduled time
    quietHoursEnabled: boolean;
    quietHoursStart: string;
    quietHoursEnd: string;
    defaultFollowUpTime: string;
    soundEnabled: boolean;
}

export const settingsService = {
    /**
     * Get user settings
     */
    getSettings: async (): Promise<UserSettings> => {
        const response = await api.get('/settings');
        return response.data.data || response.data;
    },

    /**
     * Update user settings
     */
    updateSettings: async (settings: Partial<UserSettings>): Promise<UserSettings> => {
        const response = await api.patch('/settings', settings);
        return response.data.data || response.data;
    },
};

export default settingsService;
