import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
    notificationsEnabled: boolean;
    soundEnabled: boolean;
    reminderOffset: number;
    defaultFollowUpTime: string;
    quietHoursEnabled: boolean;
    quietHoursStart: string;
    quietHoursEnd: string;
    isLoading: boolean;

    // Actions
    setNotificationsEnabled: (enabled: boolean) => void;
    setSoundEnabled: (enabled: boolean) => void;
    setReminderOffset: (offset: number) => void;
    setDefaultFollowUpTime: (time: string) => void;
    setQuietHoursEnabled: (enabled: boolean) => void;
    setQuietHours: (start: string, end: string) => void;
    setSettings: (settings: Partial<SettingsState>) => void;
    setLoading: (loading: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            // Default values
            notificationsEnabled: true,
            soundEnabled: true,
            reminderOffset: 15,
            defaultFollowUpTime: '10:00',
            quietHoursEnabled: false,
            quietHoursStart: '22:00',
            quietHoursEnd: '08:00',
            isLoading: false,

            // Actions
            setNotificationsEnabled: (enabled) =>
                set({ notificationsEnabled: enabled }),

            setSoundEnabled: (enabled) =>
                set({ soundEnabled: enabled }),

            setReminderOffset: (offset) =>
                set({ reminderOffset: offset }),

            setDefaultFollowUpTime: (time) =>
                set({ defaultFollowUpTime: time }),

            setQuietHoursEnabled: (enabled) =>
                set({ quietHoursEnabled: enabled }),

            setQuietHours: (start, end) =>
                set({ quietHoursStart: start, quietHoursEnd: end }),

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
