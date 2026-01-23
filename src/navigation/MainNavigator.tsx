import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import TodayScreen from '../screens/Today/TodayScreen';
import ClientScreen from '../screens/clients/ClientScreen';
import AddClientScreen from '../screens/clients/AddClientScreen';
import ClientDetailScreen from '../screens/clients/ClientDetailScreen';
import SettingsScreen from "../screens/Settings/SettingsScreen";
import { colors } from '../constants/theme';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();
const ClientStack = createStackNavigator();

// Header Logout Button Component removed as it's moving to Settings
const ClientSNavigator = () => (
    <ClientStack.Navigator screenOptions={{ headerShown: false }}>
        <ClientStack.Screen name="clients" component={ClientScreen} />
        <ClientStack.Screen name="clientDetail" component={ClientDetailScreen} />
        <ClientStack.Screen
            name="addClient"
            component={AddClientScreen}
            options={{ presentation: 'modal' }}
        />
    </ClientStack.Navigator>
);

export const MainNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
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
    );
};

const styles = StyleSheet.create({
    // Modal and Header Button Styles removed
});