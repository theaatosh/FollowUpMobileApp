import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';
import { useSettingsStore } from '../../store/useSettingsStore';
import { settingsService } from '../../services/settingsService';
import {
  SettingsCard,
  OptionList,
  TimeRangePicker,
  TimeGridPicker,
} from '../../components';

// Reminder timing options
const reminderOptions = [
  { label: 'At scheduled time', value: 'at_time' },
  { label: '15 minutes before', value: '15_min' },
  { label: '30 minutes before', value: '30_min' },
  { label: '1 hour before', value: '1_hour' },
];

// Default follow-up time options
const followupTimeOptions = [
  { label: '9:00 AM', value: '09:00' },
  { label: '10:00 AM', value: '10:00' },
  { label: '11:00 AM', value: '11:00' },
  { label: '2:00 PM', value: '14:00' },
  { label: '3:00 PM', value: '15:00' },
  { label: '4:00 PM', value: '16:00' },
];

/**
 * Format reminder timing for display
 */
const formatReminderTiming = (value: string): string => {
  const option = reminderOptions.find((o) => o.value === value);
  return option?.label || value;
};

/**
 * Format time for display (HH:mm to h:mm AM/PM)
 */
const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
};

const SettingsScreen: React.FC = () => {
  const {
    notificationsEnabled,
    reminderTiming,
    quietHoursStart,
    quietHoursEnd,
    defaultFollowupTime,
    soundEnabled,
    setNotificationsEnabled,
    setReminderTiming,
    setQuietHours,
    setDefaultFollowupTime,
    setSoundEnabled,
    setSettings,
  } = useSettingsStore();

  // Load settings from server on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await settingsService.getSettings();
        setSettings(settings);
      } catch (error) {
        // Use local settings if API fails
        console.log('Using local settings');
      }
    };
    loadSettings();
  }, [setSettings]);

  // Save settings to server
  const saveSettings = async (updates: Record<string, unknown>) => {
    try {
      await settingsService.updateSettings(updates);
    } catch (error) {
      console.warn('Failed to save settings:', error);
    }
  };

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    saveSettings({ notificationsEnabled: enabled });
  };

  const handleReminderTimingChange = (value: string) => {
    setReminderTiming(value);
    saveSettings({ reminderTiming: value });
  };

  const handleQuietHoursStartChange = (time: string) => {
    setQuietHours(time, quietHoursEnd);
    saveSettings({ quietHoursStart: time });
  };

  const handleQuietHoursEndChange = (time: string) => {
    setQuietHours(quietHoursStart, time);
    saveSettings({ quietHoursEnd: time });
  };

  const handleDefaultTimeChange = (time: string) => {
    setDefaultFollowupTime(time);
    saveSettings({ defaultFollowupTime: time });
  };

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    saveSettings({ soundEnabled: enabled });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.header}>Settings</Text>

        {/* Notifications Toggle */}
        <SettingsCard
          icon="🔔"
          iconColor={colors.primary}
          title="Notifications"
          subtitle="Receive reminder notifications"
          type="toggle"
          value={notificationsEnabled}
          onToggle={handleNotificationsToggle}
        />

        {/* Reminder Timing */}
        <SettingsCard
          icon="⏰"
          iconColor={colors.accent}
          title="Reminder timing"
          subtitle={formatReminderTiming(reminderTiming)}
          type="expandable"
        >
          <OptionList
            options={reminderOptions}
            selectedValue={reminderTiming}
            onSelect={handleReminderTimingChange}
          />
        </SettingsCard>

        {/* Quiet Hours */}
        <SettingsCard
          icon="🌙"
          iconColor="#6B5B95"
          title="Quiet hours"
          subtitle={`${formatTime(quietHoursStart)} – ${formatTime(quietHoursEnd)}`}
          type="expandable"
        >
          <TimeRangePicker
            startTime={quietHoursStart}
            endTime={quietHoursEnd}
            onStartChange={handleQuietHoursStartChange}
            onEndChange={handleQuietHoursEndChange}
          />
        </SettingsCard>

        {/* Default Follow-up Time */}
        <SettingsCard
          icon="📅"
          iconColor={colors.success}
          title="Default follow-up time"
          subtitle={formatTime(defaultFollowupTime)}
          type="expandable"
        >
          <TimeGridPicker
            options={followupTimeOptions}
            selectedValue={defaultFollowupTime}
            onSelect={handleDefaultTimeChange}
          />
        </SettingsCard>

        {/* Notification Sounds */}
        <SettingsCard
          icon="🔊"
          iconColor={colors.blue}
          title="Notification sounds"
          subtitle="Play sound with reminders"
          type="toggle"
          value={soundEnabled}
          onToggle={handleSoundToggle}
        />

        {/* Version Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>FollowUp v1.0.0</Text>
          <Text style={styles.footerSubtext}>
            Personal client follow-up reminders
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  header: {
    fontSize: typography.title.fontSize,
    fontWeight: typography.title.fontWeight,
    color: colors.text,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  footer: {
    marginTop: spacing.xxl,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    fontSize: typography.caption.fontSize,
    color: colors.textMuted,
    fontWeight: '500',
  },
  footerSubtext: {
    fontSize: typography.small.fontSize,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
});

export default SettingsScreen;