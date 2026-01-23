import React from 'react';
import { View, Text, StyleSheet, Linking, Alert } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';
import { FollowUp } from '../../types/followup';
import { ActionButton } from './ActionButton';

interface FollowUpCardProps {
    followup: FollowUp;
    isOverdue?: boolean;
    onMarkDone: (id: string) => void;
}

/**
 * Format relative time (e.g., "Yesterday", "10:00 AM", "2 days ago")
 */
const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        // Today - show time
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    }
};

export const FollowUpCard: React.FC<FollowUpCardProps> = ({
    followup,
    isOverdue = false,
    onMarkDone,
}) => {
    const handleCall = () => {
        if (followup.client.phone) {
            Linking.openURL(`tel:${followup.client.phone}`);
        } else {
            Alert.alert('No Phone', 'No phone number available for this client');
        }
    };

    const handleWhatsApp = () => {
        if (followup.client.phone) {
            // Remove any non-numeric characters for WhatsApp
            const phone = followup.client.phone.replace(/\D/g, '');
            Linking.openURL(`whatsapp://send?phone=${phone}`);
        } else {
            Alert.alert('No Phone', 'No phone number available for this client');
        }
    };

    const handleEmail = () => {
        if (followup.client.email) {
            Linking.openURL(`mailto:${followup.client.email}`);
        } else {
            Alert.alert('No Email', 'No email address available for this client');
        }
    };

    const handleDone = () => {
        onMarkDone(followup.id);
    };

    return (
        <View style={[styles.card, isOverdue && styles.overdueCard]}>
            {/* Header Row */}
            <View style={styles.header}>
                <Text style={styles.clientName}>{followup.client.name}</Text>
                <View style={styles.timeContainer}>
                    <Text style={styles.clockIcon}>🕐</Text>
                    <Text style={[styles.time, isOverdue && styles.overdueTime]}>
                        {formatRelativeTime(followup.scheduledAt)}
                    </Text>
                </View>
            </View>

            {/* Note */}
            {followup.note && (
                <Text style={styles.note} numberOfLines={2}>
                    {followup.note}
                </Text>
            )}

            {/* Actions Row */}
            <View style={styles.actions}>
                <View style={styles.quickActions}>
                    <ActionButton type="call" onPress={handleCall} />
                    <ActionButton type="whatsapp" onPress={handleWhatsApp} />
                    <ActionButton type="email" onPress={handleEmail} />
                </View>
                <ActionButton type="done" onPress={handleDone} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    overdueCard: {
        backgroundColor: colors.cardOverdue,
        borderWidth: 1,
        borderColor: colors.destructiveLight,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    clientName: {
        fontSize: typography.body.fontSize,
        fontWeight: '600',
        color: colors.text,
        flex: 1,
    },
    timeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    clockIcon: {
        fontSize: 12,
    },
    time: {
        fontSize: typography.small.fontSize,
        color: colors.textMuted,
    },
    overdueTime: {
        color: colors.destructive,
        fontWeight: '500',
    },
    note: {
        fontSize: typography.caption.fontSize,
        color: colors.textMuted,
        marginBottom: spacing.md,
        lineHeight: 20,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: spacing.sm,
    },
    quickActions: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
});

export default FollowUpCard;
