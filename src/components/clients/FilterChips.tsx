import React from 'react';
import {
    ScrollView,
    TouchableOpacity,
    Text,
    StyleSheet
} from 'react-native';
import { colors, spacing, borderRadius } from '../../constants/theme';
import { ClientStatus } from '../../types/client';

export type FilterValue = ClientStatus | 'all';

interface FilterChipsProps {
    selectedFilter: FilterValue;
    onSelectFilter: (filter: FilterValue) => void;
}

const FILTERS: { label: string, value: FilterValue }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Leads', value: 'lead' },
    { label: 'Inactive', value: 'inactive' },
];

export const FilterChips: React.FC<FilterChipsProps> = ({
    selectedFilter,
    onSelectFilter
}) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {FILTERS.map((filter) => {
                const isActive = selectedFilter === filter.value;
                return (
                    <TouchableOpacity
                        key={filter.value}
                        style={[
                            styles.chip,
                            isActive && styles.activeChip
                        ]}
                        onPress={() => onSelectFilter(filter.value)}
                        activeOpacity={0.7}
                    >
                        <Text style={[
                            styles.chipText,
                            isActive && styles.activeChipText
                        ]}>
                            {filter.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        gap: spacing.sm,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F0F0F0',
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    activeChip: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.textMuted,
    },
    activeChipText: {
        color: '#FFFFFF',
    },
});
