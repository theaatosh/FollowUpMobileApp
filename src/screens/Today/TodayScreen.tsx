import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    RefreshControl,
    Text,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { colors, spacing } from '../../constants/theme';
import { FollowUp } from '../../types/followup';
import { followupService } from '../../services/followupService';
import {
    GreetingHeader,
    SectionHeader,
    FollowUpCard,
    FloatingActionButton,
} from '../../components';

const TodayScreen: React.FC = () => {
    const [overdueFollowups, setOverdueFollowups] = useState<FollowUp[]>([]);
    const [todayFollowups, setTodayFollowups] = useState<FollowUp[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const fetchFollowups = useCallback(async () => {
        try {
            const [overdue, today] = await Promise.all([
                followupService.getOverdueFollowups(),
                followupService.getTodayFollowups(),
            ]);
            setOverdueFollowups(overdue);
            setTodayFollowups(today);
        } catch (error) {
            console.error('Failed to fetch followups:', error);
            // Don't show error on initial load - use mock data for demo
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchFollowups();
    }, [fetchFollowups]);

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        fetchFollowups();
    }, [fetchFollowups]);

    const handleMarkDone = async (id: string) => {
        try {
            await followupService.markAsDone(id);
            // Remove from lists
            setOverdueFollowups((prev) => prev.filter((f) => f.id !== id));
            setTodayFollowups((prev) => prev.filter((f) => f.id !== id));
        } catch (error) {
            Alert.alert('Error', 'Failed to mark followup as done');
        }
    };

    const handleAddFollowup = () => {
        // TODO: Navigate to add followup screen
        Alert.alert('Add Followup', 'Navigate to add followup screen');
    };

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    const hasOverdue = overdueFollowups.length > 0;
    const hasToday = todayFollowups.length > 0;
    const isEmpty = !hasOverdue && !hasToday;

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={handleRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary]}
                    />
                }
            >
                <GreetingHeader title="Today" />

                {/* Overdue Section */}
                {hasOverdue && (
                    <>
                        <SectionHeader
                            title="Needs Attention"
                            count={overdueFollowups.length}
                            type="overdue"
                        />
                        {overdueFollowups.map((followup) => (
                            <FollowUpCard
                                key={followup.id}
                                followup={followup}
                                isOverdue
                                onMarkDone={handleMarkDone}
                            />
                        ))}
                    </>
                )}

                {/* Today Section */}
                {hasToday && (
                    <>
                        <SectionHeader
                            title="Today"
                            count={todayFollowups.length}
                            type="today"
                        />
                        {todayFollowups.map((followup) => (
                            <FollowUpCard
                                key={followup.id}
                                followup={followup}
                                onMarkDone={handleMarkDone}
                            />
                        ))}
                    </>
                )}

                {/* Empty State */}
                {isEmpty && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>🎉</Text>
                        <Text style={styles.emptyTitle}>All caught up!</Text>
                        <Text style={styles.emptyMessage}>
                            No followups scheduled for today. Tap + to add one.
                        </Text>
                    </View>
                )}

                {/* Bottom padding for FAB */}
                <View style={styles.bottomPadding} />
            </ScrollView>

            <FloatingActionButton onPress={handleAddFollowup} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingTop: 100,
    },
    emptyEmoji: {
        fontSize: 64,
        marginBottom: spacing.lg,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text,
        marginBottom: spacing.sm,
    },
    emptyMessage: {
        fontSize: 16,
        color: colors.textMuted,
        textAlign: 'center',
        lineHeight: 24,
    },
    bottomPadding: {
        height: 100,
    },
});

export default TodayScreen;