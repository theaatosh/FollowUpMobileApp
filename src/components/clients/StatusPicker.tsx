import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../../constants/theme';
import { ClientStatus } from '../../types/client';

interface StatusPickerProps {
    value: ClientStatus;
    onSelect: (status: ClientStatus) => void;
}

const STATUS_OPTIONS: { label: string; value: ClientStatus }[] = [
    { label: 'Lead', value: 'lead' },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Closed', value: 'closed' },
];

export const StatusPicker: React.FC<StatusPickerProps> = ({ value, onSelect }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.wrapper}>
                {STATUS_OPTIONS.map((option) => {
                    const isActive = value === option.value;
                    return (
                        <TouchableOpacity
                            key={option.value}
                            style={[
                                styles.option,
                                isActive && styles.activeOption
                            ]}
                            onPress={() => onSelect(option.value)}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.optionText,
                                isActive && styles.activeOptionText
                            ]}>
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.xl,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        marginBottom: spacing.xs,
        paddingHorizontal: 4,
    },
    wrapper: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: borderRadius.lg,
        padding: 4,
        gap: 4,
    },
    option: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: borderRadius.md,
    },
    activeOption: {
        backgroundColor: colors.primary,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    optionText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.textMuted,
    },
    activeOptionText: {
        color: '#FFFFFF',
    },
});
