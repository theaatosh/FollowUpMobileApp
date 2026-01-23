import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';

interface SectionHeaderProps {
    title: string;
    count: number;
    type?: 'overdue' | 'today' | 'upcoming';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    count,
    type = 'today',
}) => {
    const isOverdue = type === 'overdue';

    return (
        <View style={styles.container}>
            <Text style={[styles.title, isOverdue && styles.overdueTitle]}>
                {title.toUpperCase()} ({count})
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    title: {
        fontSize: typography.small.fontSize,
        fontWeight: typography.small.fontWeight,
        color: colors.textMuted,
        letterSpacing: 0.5,
    },
    overdueTitle: {
        color: colors.destructive,
    },
});

export default SectionHeader;
