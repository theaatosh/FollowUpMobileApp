import { NavigationContainer } from "@react-navigation/native"
import { MainNavigator } from "./MainNavigator";
import { AuthNavigator } from "./AuthNavigator";
import { useAuthStore } from "../store/useAuthStore";



export const AppNavigator = () => {
    const { isAuthenticated } = useAuthStore()
    return (
        <NavigationContainer>
            {isAuthenticated ? (
                <MainNavigator />
            ) : (
                <AuthNavigator />
            )}
        </NavigationContainer>
    )
}