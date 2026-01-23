import { useState } from 'react';
import {
    TouchableOpacity,
    Text,
    Modal,
    View,
    StyleSheet,
    Pressable
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import TodayScreen from '../screens/Today/TodayScreen';
import ClientScreen from '../screens/clients/ClientScreen';
import ClientDetailScreen from '../screens/clients/ClientDetailScreen';
import SettingsScreen from "../screens/Settings/SettingsScreen";
import { useAuthStore } from '../store/useAuthStore';
import api from '../services/api';
import { colors } from '../constants/theme';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();
const ClientStack = createStackNavigator();

// Logout Confirmation Modal Component
const LogoutModal = ({
    visible,
    onCancel,
    onConfirm
}: {
    visible: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}) => (
    <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={onCancel}
    >
        <Pressable style={styles.modalOverlay} onPress={onCancel}>
            <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
                <Text style={styles.modalTitle}>Confirm Logout</Text>
                <Text style={styles.modalMessage}>
                    Are you sure you want to logout?
                </Text>
                <View style={styles.modalButtons}>
                    <TouchableOpacity
                        style={[styles.modalButton, styles.cancelButton]}
                        onPress={onCancel}
                    >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.modalButton, styles.logoutButton]}
                        onPress={onConfirm}
                    >
                        <Text style={styles.logoutButtonText}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </Pressable>
        </Pressable>
    </Modal>
);

// Header Logout Button Component
const HeaderLogoutButton = ({ onPress }: { onPress: () => void }) => (
    <TouchableOpacity style={styles.headerButton} onPress={onPress}>
        <Text style={styles.headerButtonText}>Logout</Text>
    </TouchableOpacity>
);

const ClientSNavigator = () => (
    <ClientStack.Navigator>
        <ClientStack.Screen name="clients" component={ClientScreen} />
        <ClientStack.Screen name="clientDetail" component={ClientDetailScreen} />
    </ClientStack.Navigator>
);

export const MainNavigator = () => {
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const { logout } = useAuthStore();

    const handleLogoutPress = () => {
        setShowLogoutModal(true);
    };

    const handleLogoutCancel = () => {
        setShowLogoutModal(false);
    };

    const handleLogoutConfirm = async () => {
        setShowLogoutModal(false);
        try {
            // Call logout endpoint to invalidate tokens on server
            await api.post('/auth/logout');
        } catch (error) {
            // Even if API call fails, still logout locally
            console.warn('Logout API call failed:', error);
        } finally {
            // Always clear local state
            logout();
        }
    };

    const screenOptions = {
        headerRight: () => <HeaderLogoutButton onPress={handleLogoutPress} />,
    };

    return (
        <>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerRight: () => <HeaderLogoutButton onPress={handleLogoutPress} />,
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName: string = 'help-circle-outline';

                        if (route.name === 'Today') {
                            iconName = focused ? 'calendar' : 'calendar-outline';
                        } else if (route.name === 'ClientsTab') {
                            iconName = focused ? 'people' : 'people-outline';
                        } else if (route.name === 'Settings') {
                            iconName = focused ? 'settings' : 'settings-outline';
                        }

                        return <Icon name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: colors.textMuted,
                    tabBarStyle: {
                        paddingBottom: 8,
                        paddingTop: 8,
                        height: 65,
                        backgroundColor: '#FFFFFF',
                        borderTopWidth: 1,
                        borderTopColor: '#F0F0F0',
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '500',
                        marginBottom: 4,
                    },
                })}
            >
                <Tab.Screen
                    name="Today"
                    component={TodayScreen}
                    options={{ title: 'Today' }}
                />
                <Tab.Screen
                    name="ClientsTab"
                    component={ClientSNavigator}
                    options={{ title: 'Clients' }}
                />
                <Tab.Screen
                    name="Settings"
                    component={SettingsScreen}
                />
            </Tab.Navigator>

            <LogoutModal
                visible={showLogoutModal}
                onCancel={handleLogoutCancel}
                onConfirm={handleLogoutConfirm}
            />
        </>
    );
};

const styles = StyleSheet.create({
    // Header Button Styles
    headerButton: {
        marginRight: 15,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#FF3B30',
        borderRadius: 6,
    },
    headerButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },

    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        width: '85%',
        maxWidth: 340,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
        elevation: 8,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    modalMessage: {
        fontSize: 16,
        color: '#666666',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#F2F2F7',
    },
    cancelButtonText: {
        color: '#1A1A1A',
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        backgroundColor: '#FF3B30',
    },
    logoutButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});