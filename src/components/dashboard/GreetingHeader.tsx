import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';
import { useAuthStore } from '../../store/useAuthStore';

/**
 * Get greeting based on current time
 */
const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
};

/**
 * Get emoji based on time of day
 */
const getGreetingEmoji = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return '☀️';
    if (hour < 17) return '🌤️';
    return '🌙';
};

interface GreetingHeaderProps {
    title?: string;
}

export const GreetingHeader: React.FC<GreetingHeaderProps> = ({ title = 'Today' }) => {
    const { user } = useAuthStore();
    const userName = user?.fullName || 'there';
console.log(user);
    return (
        <View style={styles.container}>
            <Text style={styles.greeting}>
                {getGreetingEmoji()} {getGreeting()}, {userName}
            </Text>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xl,
        paddingBottom: spacing.md,
    },
    greeting: {
        fontSize: typography.caption.fontSize,
        color: colors.textMuted,
        marginBottom: spacing.xs,
    },
    title: {
        fontSize: typography.title.fontSize,
        fontWeight: typography.title.fontWeight,
        color: colors.text,
    },
});

export default GreetingHeader;
