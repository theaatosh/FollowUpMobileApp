import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';
import { Client } from '../../types/client';

interface ClientCardProps {
    client: Client;
    onPress: () => void;
}

export const ClientCard: React.FC<ClientCardProps> = ({ client, onPress }) => {
    // Get initials for avatar
    const initials = client.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    // Dynamic status badge styling
    const getBadgeStyle = () => {
        switch (client.status) {
            case 'active': return { bg: '#E8F5E9', text: colors.success };
            case 'lead': return { bg: '#FFF3E0', text: '#F57C00' };
            case 'inactive': return { bg: '#F5F5F5', text: colors.textMuted };
            default: return { bg: '#F5F5F5', text: colors.textMuted };
        }
    };

    const badgeStyle = getBadgeStyle();

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {/* Avatar */}
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
            </View>

            {/* Info Container */}
            <View style={{ flex: 1, marginLeft: spacing.md }}>
                <View style={styles.nameRow}>
                    <Text style={styles.name}>{client.name}</Text>
                    <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
                        <Text style={[styles.badgeText, { color: badgeStyle.text }]}>
                            {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                        </Text>
                    </View>
                </View>

                {client.nextFollowUp && (
                    <View style={styles.followUpRow}>
                        <Icon name="calendar-outline" size={14} color={colors.textLight} />
                        <Text style={styles.followUpText}>
                            {/* In a real app we'd use a date formatter like date-fns */}
                            {client.nextFollowUp}
                        </Text>
                    </View>
                )}
            </View>

            {/* Chevron */}
            <Icon name="chevron-forward" size={20} color="#D1D1D6" />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FDF2F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primary,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text,
        marginRight: spacing.sm,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
    },
    followUpRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    followUpText: {
        fontSize: 13,
        color: colors.textLight,
        marginLeft: 4,
    },
});
