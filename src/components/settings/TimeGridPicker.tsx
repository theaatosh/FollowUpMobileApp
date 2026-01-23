import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface TimeOption {
    label: string;
    value: string;
}

interface TimeGridPickerProps {
    options: TimeOption[];
    selectedValue: string;
    onSelect: (value: string) => void;
    columns?: number;
}

export const TimeGridPicker: React.FC<TimeGridPickerProps> = ({
    options,
    selectedValue,
    onSelect,
    columns = 3,
}) => {
    return (
        <View style={styles.container}>
            {options.map((option) => {
                const isSelected = option.value === selectedValue;

                return (
                    <TouchableOpacity
                        key={option.value}
                        style={[
                            styles.timeButton,
                            { width: `${100 / columns - 2}%` },
                            isSelected && styles.selectedButton,
                        ]}
                        onPress={() => onSelect(option.value)}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.timeText, isSelected && styles.selectedText]}>
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
        justifyContent: 'flex-start',
    },
    timeButton: {
        backgroundColor: colors.background,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.sm,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedButton: {
        backgroundColor: colors.primary,
    },
    timeText: {
        fontSize: typography.caption.fontSize,
        color: colors.text,
        fontWeight: '500',
    },
    selectedText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});

export default TimeGridPicker;
