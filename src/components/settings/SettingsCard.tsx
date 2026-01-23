import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    LayoutAnimation,
    Platform,
    UIManager,
    Switch,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface SettingsCardProps {
    icon: string;
    iconColor?: string;
    title: string;
    subtitle?: string;
    type: 'toggle' | 'expandable';
    value?: boolean;
    onToggle?: (value: boolean) => void;
    onPress?: () => void;
    expanded?: boolean;
    children?: React.ReactNode;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({
    icon,
    iconColor = colors.primary,
    title,
    subtitle,
    type,
    value = false,
    onToggle,
    onPress,
    expanded = false,
    children,
}) => {
    const [isExpanded, setIsExpanded] = useState(expanded);
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(rotateAnim, {
            toValue: isExpanded ? 1 : 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [isExpanded, rotateAnim]);

    const handlePress = () => {
        if (type === 'expandable') {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setIsExpanded(!isExpanded);
            onPress?.();
        }
    };

    const chevronRotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '90deg'],
    });

    const iconBgColor = iconColor + '15'; // 15% opacity

    return (
        <View style={styles.cardContainer}>
            <TouchableOpacity
                style={styles.card}
                onPress={handlePress}
                activeOpacity={type === 'toggle' ? 1 : 0.7}
                disabled={type === 'toggle'}
            >
                {/* Icon */}
                <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
                    <Text style={styles.icon}>{icon}</Text>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <Text style={styles.title}>{title}</Text>
                    {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                </View>

                {/* Right Side - Toggle or Chevron */}
                {type === 'toggle' ? (
                    <Switch
                        value={value}
                        onValueChange={onToggle}
                        trackColor={{ false: colors.border, true: colors.primaryLight }}
                        thumbColor={value ? colors.primary : '#f4f3f4'}
                        ios_backgroundColor={colors.border}
                    />
                ) : (
                    <Animated.Text
                        style={[styles.chevron, { transform: [{ rotate: chevronRotation }] }]}
                    >
                        ›
                    </Animated.Text>
                )}
            </TouchableOpacity>

            {/* Expandable Content */}
            {type === 'expandable' && isExpanded && (
                <View style={styles.expandedContent}>{children}</View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: colors.card,
        borderRadius: borderRadius.lg,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'hidden',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.md,
    },
    icon: {
        fontSize: 22,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: typography.body.fontSize,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: typography.caption.fontSize,
        color: colors.textMuted,
    },
    chevron: {
        fontSize: 28,
        color: colors.textMuted,
        fontWeight: '300',
    },
    expandedContent: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
        paddingTop: spacing.xs,
    },
});

export default SettingsCard;
