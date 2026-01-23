import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface Option {
    label: string;
    value: string;
}

interface OptionListProps {
    options: Option[];
    selectedValue: string;
    onSelect: (value: string) => void;
}

export const OptionList: React.FC<OptionListProps> = ({
    options,
    selectedValue,
    onSelect,
}) => {
    return (
        <View style={styles.container}>
            {options.map((option, index) => {
                const isSelected = option.value === selectedValue;
                const isLast = index === options.length - 1;

                return (
                    <TouchableOpacity
                        key={option.value}
                        style={[
                            styles.option,
                            isSelected && styles.selectedOption,
                            !isLast && styles.optionBorder,
                        ]}
                        onPress={() => onSelect(option.value)}
                        activeOpacity={0.7}
                    >
                        <Text style={[styles.optionText, isSelected && styles.selectedText]}>
                            {option.label}
                        </Text>
                        {isSelected && <Text style={styles.checkmark}>✓</Text>}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.background,
        borderRadius: borderRadius.md,
        overflow: 'hidden',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
    },
    optionBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    selectedOption: {
        backgroundColor: colors.primaryLight,
    },
    optionText: {
        fontSize: typography.caption.fontSize,
        color: colors.text,
    },
    selectedText: {
        color: colors.primary,
        fontWeight: '600',
    },
    checkmark: {
        fontSize: 16,
        color: colors.primary,
        fontWeight: '600',
    },
});

export default OptionList;
