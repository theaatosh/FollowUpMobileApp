import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
    notificationsEnabled: boolean;
    reminderTiming: string;
    quietHoursStart: string;
    quietHoursEnd: string;
    defaultFollowupTime: string;
    soundEnabled: boolean;
    isLoading: boolean;

    // Actions
    setNotificationsEnabled: (enabled: boolean) => void;
    setReminderTiming: (timing: string) => void;
    setQuietHours: (start: string, end: string) => void;
    setDefaultFollowupTime: (time: string) => void;
    setSoundEnabled: (enabled: boolean) => void;
    setSettings: (settings: Partial<SettingsState>) => void;
    setLoading: (loading: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            // Default values
            notificationsEnabled: true,
            reminderTiming: '15_min',
            quietHoursStart: '22:00',
            quietHoursEnd: '08:00',
            defaultFollowupTime: '10:00',
            soundEnabled: true,
            isLoading: false,

            // Actions
            setNotificationsEnabled: (enabled) =>
                set({ notificationsEnabled: enabled }),

            setReminderTiming: (timing) =>
                set({ reminderTiming: timing }),

            setQuietHours: (start, end) =>
                set({ quietHoursStart: start, quietHoursEnd: end }),

            setDefaultFollowupTime: (time) =>
                set({ defaultFollowupTime: time }),

            setSoundEnabled: (enabled) =>
                set({ soundEnabled: enabled }),

            setSettings: (settings) =>
                set((state) => ({ ...state, ...settings })),

            setLoading: (loading) =>
                set({ isLoading: loading }),
        }),
        {
            name: 'settings-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);

export default useSettingsStore;
