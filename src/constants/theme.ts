/**
 * Theme configuration matching the web dashboard design
 */

export const colors = {
    // Primary coral color - used for main actions, FAB, active states
    primary: '#E07857',
    primaryLight: 'rgba(224, 120, 87, 0.1)',

    // Destructive red - overdue items, warnings
    destructive: '#D14343',
    destructiveLight: 'rgba(209, 67, 67, 0.08)',

    // Success green - WhatsApp button
    success: '#4CAF50',
    successLight: 'rgba(76, 175, 80, 0.1)',

    // Accent teal - Email button
    accent: '#26A69A',
    accentLight: 'rgba(38, 166, 154, 0.1)',

    // Blue - Call button
    blue: '#2196F3',
    blueLight: 'rgba(33, 150, 243, 0.1)',

    // Backgrounds
    background: '#FAF9F7',
    card: '#FFFFFF',
    cardOverdue: 'rgba(209, 67, 67, 0.05)',

    // Text colors
    text: '#1A1A1A',
    textMuted: '#666666',
    textLight: '#999999',

    // Borders
    border: '#E5E5E5',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
};

export const borderRadius = {
    sm: 6,
    md: 10,
    lg: 16,
    xl: 20,
};

export const typography = {
    title: {
        fontSize: 32,
        fontWeight: '700' as const,
    },
    heading: {
        fontSize: 20,
        fontWeight: '600' as const,
    },
    body: {
        fontSize: 16,
        fontWeight: '400' as const,
    },
    caption: {
        fontSize: 14,
        fontWeight: '400' as const,
    },
    small: {
        fontSize: 12,
        fontWeight: '500' as const,
    },
};
