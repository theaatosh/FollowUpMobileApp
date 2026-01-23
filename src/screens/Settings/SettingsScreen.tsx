import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../../constants/theme';
import { useSettingsStore } from '../../store/useSettingsStore';
import { settingsService, UserSettings } from '../../services/settingsService';
import {
  SettingsCard,
  OptionList,
  TimeRangePicker,
  TimeGridPicker,
} from '../../components';

// Reminder timing options
const reminderOptions = [
  { label: 'At scheduled time', value: 0 },
  { label: '15 minutes before', value: 15 },
  { label: '30 minutes before', value: 30 },
  { label: '1 hour before', value: 60 },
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
const formatReminderTiming = (value: number): string => {
  const option = reminderOptions.find((o) => o.value === value);
  return option?.label || `${value} minutes before`;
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
    reminderOffset,
    quietHoursEnabled,
    quietHoursStart,
    quietHoursEnd,
    defaultFollowUpTime,
    soundEnabled,
    setNotificationsEnabled,
    setReminderOffset,
    setQuietHoursEnabled,
    setQuietHours,
    setDefaultFollowUpTime,
    setSoundEnabled,
    setSettings,
  } = useSettingsStore();

  const [isSaving, setIsSaving] = React.useState(false);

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
  const saveSettings = async (updates: Partial<UserSettings>) => {
    setIsSaving(true);
    try {
      await settingsService.updateSettings(updates);
    } catch (error) {
      console.warn('Failed to save settings:', error);
      Alert.alert(
        'Update Failed',
        'Could not sync changes with the server. Please check your connection.'
      );
      // Re-fetch to sync local state with server
      const settings = await settingsService.getSettings();
      setSettings(settings);
    } finally {
      setIsSaving(false);
    }
  };

  const handleNotificationsToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    saveSettings({ notificationsEnabled: enabled });
  };

  const handleReminderTimingChange = (value: number) => {
    setReminderOffset(value);
    saveSettings({ reminderOffset: value });
  };

  const handleQuietHoursStartChange = (time: string) => {
    setQuietHours(time, quietHoursEnd);
    // Send both start and end for atomic update
    saveSettings({ quietHoursStart: time, quietHoursEnd });
  };

  const handleQuietHoursEndChange = (time: string) => {
    setQuietHours(quietHoursStart, time);
    // Send both start and end for atomic update
    saveSettings({ quietHoursStart, quietHoursEnd: time });
  };

  const handleDefaultTimeChange = (time: string) => {
    setDefaultFollowUpTime(time);
    saveSettings({ defaultFollowUpTime: time });
  };

  const handleQuietHoursToggle = (enabled: boolean) => {
    setQuietHoursEnabled(enabled);
    saveSettings({ quietHoursEnabled: enabled });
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
        <View style={styles.headerRow}>
          <Text style={styles.header}>Settings</Text>
          {isSaving && (
            <View style={styles.savingBadge}>
              <Text style={styles.savingText}>Saving...</Text>
            </View>
          )}
        </View>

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
          subtitle={formatReminderTiming(reminderOffset)}
          type="expandable"
        >
          <OptionList
            options={reminderOptions as any}
            selectedValue={reminderOffset as any}
            onSelect={handleReminderTimingChange as any}
          />
        </SettingsCard>

        {/* Quiet Hours Toggle */}
        <SettingsCard
          icon="🌙"
          iconColor="#6B5B95"
          title="Quiet hours"
          subtitle="Silence notifications during specific times"
          type="toggle"
          value={quietHoursEnabled}
          onToggle={handleQuietHoursToggle}
        />

        {/* Quiet Hours Range */}
        {quietHoursEnabled && (
          <SettingsCard
            icon="⌛"
            iconColor="#6B5B95"
            title="Quiet hours range"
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
        )}

        {/* Default Follow-up Time */}
        <SettingsCard
          icon="📅"
          iconColor={colors.success}
          title="Default follow-up time"
          subtitle={formatTime(defaultFollowUpTime)}
          type="expandable"
        >
          <TimeGridPicker
            options={followupTimeOptions}
            selectedValue={defaultFollowUpTime}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  header: {
    fontSize: typography.title.fontSize,
    fontWeight: typography.title.fontWeight,
    color: colors.text,
  },
  savingBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  savingText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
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