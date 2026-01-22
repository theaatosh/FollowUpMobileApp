import { NavigationContainer } from "@react-navigation/native"
import { MainNavigator } from "./MainNavigator";
import { AuthNavigator } from "./AuthNavigator";



const isAuth=false;
export const AppNavigator=()=>{
    return(
        <NavigationContainer>
            {isAuth?(
                <MainNavigator/>
            ):(
                <AuthNavigator/>
            )}
        </NavigationContainer>
    )
}