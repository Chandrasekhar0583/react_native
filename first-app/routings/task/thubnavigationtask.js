import React from "react";
import { View, Text } from "react-native";
// import ScreenStk from "./Screen1"
// import Screen4 from "./Screen2"
// import Screen5 from "./Screen3"
// import Authentication from "../../Authentication";/
import Authentication from "../../Authentication";
import { NavigationIndependentTree } from "@react-navigation/native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TopbarRoute from "../topbar/topbarRoute";
import Icon from 'react-native-vector-icons/FontAwesome';
import ScreenBtm from "../Bottomtabs/screenbtm";
import { Ionicons } from '@expo/vector-icons';
// import ScreenStk from "./topbar/topbarRoute";
const RouteTask = () => {
    const Stack = createStackNavigator();
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: 'white'
                    },
                    headerTintColor: "#1E3A5F",
                    headerTitleAlign: "center",
                    headerRight: () => (
                        <Icon name="bell" color= "#1E3A5F" size={30} style={{ marginRight: 15 }} />
                    ),
                    // headerLeft: () => (
                    //     <Icon name="long-arrow-left" color= "#1E3A5F" size={33} style={{ marginRight: 15 }} />
                    // ),
                    headerTitleStyle: {
                        color: '#1E3A5F',
                        fontWeight: 900,
                        fontSize: 30,
                    },
                    // headerLeft: () => (
                    //     // <Ionicons name="arrow-back" size={30} color="#1E3A5F" style={{ marginLeft: 15 }} />
                    //   )
                    // headerLeft:{
                    //     color:"#1E3A5F",
                    // }
                }}>
                    <Stack.Screen name="Authentication" options={{headerShown:false}} component={Authentication}/> 
                <Stack.Screen name="Technical Hub" options={{ headerShown: false }} component={ScreenBtm} />
                <Stack.Screen name="profile" component={TopbarRoute} />
                {/* <Stack.Screen name="Screen5" component={Screen5} /> */}
            </Stack.Navigator>
        </NavigationContainer>
    )
}
export default RouteTask;