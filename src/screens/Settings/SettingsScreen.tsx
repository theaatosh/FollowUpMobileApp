import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Modal,
  Pressable
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../../constants/theme';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useAuthStore } from '../../store/useAuthStore';
import api from '../../services/api';
import authService from '../../services/authService';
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

  const { logout } = useAuthStore();
  const [isSaving, setIsSaving] = React.useState(false);
  const [showLogoutModal, setShowLogoutModal] = React.useState(false);

  console.log('SettingsScreen render, showLogoutModal:', showLogoutModal);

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

  const handleLogoutPress = () => {
    console.log('Logout button pressed');
    setShowLogoutModal(true);
  };

  const handleLogoutCancel = () => {
    console.log('Logout cancelled');
    setShowLogoutModal(false);
  };

  const handleLogoutConfirm = async () => {
    console.log('Logout confirmed');
    setShowLogoutModal(false);
    try {
      await authService.logout();
    } catch (error) {
      console.warn('Logout failed:', error);
    } finally {
      logout();
    }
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

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButtonContainer}
          onPress={handleLogoutPress}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        {/* Version Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>FollowUp v1.0.0</Text>
          <Text style={styles.footerSubtext}>
            Personal client follow-up reminders
          </Text>
        </View>
      </ScrollView>

      {/* Logout Modal */}
      <Modal
        transparent
        visible={showLogoutModal}
        animationType="fade"
        onRequestClose={handleLogoutCancel}
      >
        <Pressable style={styles.modalOverlay} onPress={handleLogoutCancel}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to logout?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={handleLogoutCancel}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmLogoutButton]}
                onPress={handleLogoutConfirm}
              >
                <Text style={styles.confirmLogoutButtonText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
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
    color: colors.textLight,
    fontWeight: '500',
  },
  footerSubtext: {
    fontSize: typography.small.fontSize,
    color: colors.textLight,
    marginTop: spacing.xs,
  },

  // Logout Button Styles
  logoutButtonContainer: {
    marginTop: spacing.xxl,
    marginHorizontal: spacing.lg,
    backgroundColor: '#FFFFFF',
    paddingVertical: spacing.md + 4,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutButtonText: {
    color: colors.destructive,
    fontSize: 16,
    fontWeight: '600',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '85%',
    maxWidth: 340,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F2F2F7',
  },
  cancelButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  confirmLogoutButton: {
    backgroundColor: colors.destructive,
  },
  confirmLogoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;