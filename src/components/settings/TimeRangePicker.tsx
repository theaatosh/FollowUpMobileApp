import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface TimeRangePickerProps {
    startTime: string; // Format: "HH:mm"
    endTime: string;
    onStartChange: (time: string) => void;
    onEndChange: (time: string) => void;
}

/**
 * Convert "HH:mm" string to Date object
 */
const timeStringToDate = (timeString: string): Date => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
};

/**
 * Convert Date to "HH:mm" string
 */
const dateToTimeString = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
};

/**
 * Format time for display
 */
const formatTimeDisplay = (timeString: string): string => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
};

export const TimeRangePicker: React.FC<TimeRangePickerProps> = ({
    startTime,
    endTime,
    onStartChange,
    onEndChange,
}) => {
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);

    const handleStartChange = (event: DateTimePickerEvent, date?: Date) => {
        setShowStartPicker(Platform.OS === 'ios');
        if (date) {
            onStartChange(dateToTimeString(date));
        }
    };

    const handleEndChange = (event: DateTimePickerEvent, date?: Date) => {
        setShowEndPicker(Platform.OS === 'ios');
        if (date) {
            onEndChange(dateToTimeString(date));
        }
    };

    return (
        <View style={styles.container}>
            {/* Start Time */}
            <View style={styles.timeSection}>
                <Text style={styles.label}>Start</Text>
                <TouchableOpacity
                    style={styles.timeButton}
                    onPress={() => setShowStartPicker(true)}
                >
                    <Text style={styles.timeText}>{formatTimeDisplay(startTime)}</Text>
                </TouchableOpacity>
            </View>

            {/* Separator */}
            <Text style={styles.separator}>–</Text>

            {/* End Time */}
            <View style={styles.timeSection}>
                <Text style={styles.label}>End</Text>
                <TouchableOpacity
                    style={styles.timeButton}
                    onPress={() => setShowEndPicker(true)}
                >
                    <Text style={styles.timeText}>{formatTimeDisplay(endTime)}</Text>
                </TouchableOpacity>
            </View>

            {/* Start Time Picker */}
            {showStartPicker && (
                <DateTimePicker
                    value={timeStringToDate(startTime)}
                    mode="time"
                    is24Hour={false}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleStartChange}
                />
            )}

            {/* End Time Picker */}
            {showEndPicker && (
                <DateTimePicker
                    value={timeStringToDate(endTime)}
                    mode="time"
                    is24Hour={false}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleEndChange}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
    },
    timeSection: {
        flex: 1,
        alignItems: 'center',
    },
    label: {
        fontSize: typography.small.fontSize,
        color: colors.textMuted,
        marginBottom: spacing.xs,
    },
    timeButton: {
        backgroundColor: colors.background,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderRadius: borderRadius.md,
        minWidth: 100,
        alignItems: 'center',
    },
    timeText: {
        fontSize: typography.body.fontSize,
        color: colors.text,
        fontWeight: '500',
    },
    separator: {
        fontSize: 20,
        color: colors.textMuted,
        marginTop: spacing.lg,
    },
});

export default TimeRangePicker;
