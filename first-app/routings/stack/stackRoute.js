import React from "react";
import { View, Text } from "react-native";
import ScreenStk from "./Screen1"
import Screen4 from "./Screen2"
import Screen5 from "./Screen3"
import { NavigationIndependentTree } from "@react-navigation/native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TopbarRoute from "../topbar/topbarRoute";
import Icon from 'react-native-vector-icons/FontAwesome'
// import ScreenStk from "../topbar/Screen1";
const RouteStack = () => {
    const Stack = createStackNavigator();
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#668738'
                    },
                    headerTintColor: "white",
                    headerTitleAlign: "center",
                    headerRight: () => (
                        <Icon name="bell" color="yellow" size={30} style={{ marginRight: 15 }} />
                    ),
                    // headerLeft:() => (
                    //     <></>
                    // ),
                    headerTitleStyle: {
                        color: 'red',
                        fontWeight: 900,
                        fontSize: 30,
                    },
                }}>
                <Stack.Screen name="Technical Hub" options={{ headerShown: false }} component={TopbarRoute} />
                {/* <Stack.Screen name="ScreenStk" component={ScreenStk}/> */}
                <Stack.Screen name="Screen4" component={Screen4} />
                <Stack.Screen name="Screen5" component={Screen5} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}
export default RouteStack;