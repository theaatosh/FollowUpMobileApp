import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import TodayScreen from '../screens/Today/TodayScreen';
import ClientScreen from '../screens/clients/ClientScreen';
import ClientDetailScreen from '../screens/clients/ClientDetailScreen';
import SettingsScreen from "../screens/Settings/SettingsScreen";

const Tab=createBottomTabNavigator();
const ClientStack=createStackNavigator();

const ClientSNavigator=()=>(
    <ClientStack.Navigator>
        <ClientStack.Screen name="clients" component={ClientScreen}/>
        <ClientStack.Screen name="clientDetail" component={ClientDetailScreen}/>
    </ClientStack.Navigator>
)

export const MainNavigator=()=>(
<Tab.Navigator>

    <Tab.Screen name="Today" component={TodayScreen}/>
    <Tab.Screen name="ClientsTab" component={ClientSNavigator}/>
    <Tab.Screen name="Settings" component={SettingsScreen}/>

</Tab.Navigator>
)