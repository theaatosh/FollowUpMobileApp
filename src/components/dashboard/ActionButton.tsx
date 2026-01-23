import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

type ActionType = 'call' | 'whatsapp' | 'email' | 'done';

interface ActionButtonProps {
    type: ActionType;
    onPress: () => void;
    disabled?: boolean;
}

const actionConfig: Record<ActionType, { icon: string; label: string; color: string; bgColor: string }> = {
    call: {
        icon: '📞',
        label: 'Call',
        color: colors.blue,
        bgColor: colors.blueLight,
    },
    whatsapp: {
        icon: '💬',
        label: 'WhatsApp',
        color: colors.success,
        bgColor: colors.successLight,
    },
    email: {
        icon: '✉️',
        label: 'Email',
        color: colors.accent,
        bgColor: colors.accentLight,
    },
    done: {
        icon: '✓',
        label: 'Done',
        color: '#FFFFFF',
        bgColor: colors.primary,
    },
};

export const ActionButton: React.FC<ActionButtonProps> = ({
    type,
    onPress,
    disabled = false,
}) => {
    const config = actionConfig[type];
    const isDone = type === 'done';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: config.bgColor },
                isDone && styles.doneButton,
                disabled && styles.disabled,
            ]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.7}
        >
            {isDone ? (
                <Text style={[styles.doneLabel, { color: config.color }]}>{config.label}</Text>
            ) : (
                <View style={styles.iconButton}>
                    <Text style={styles.icon}>{config.icon}</Text>
                    <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: borderRadius.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButton: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        alignItems: 'center',
        minWidth: 60,
    },
    icon: {
        fontSize: 18,
        marginBottom: 2,
    },
    label: {
        fontSize: typography.small.fontSize - 1,
        fontWeight: '500',
    },
    doneButton: {
        paddingVertical: spacing.sm + 2,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.lg,
    },
    doneLabel: {
        fontSize: typography.caption.fontSize,
        fontWeight: '600',
    },
    disabled: {
        opacity: 0.5,
    },
});

export default ActionButton;
