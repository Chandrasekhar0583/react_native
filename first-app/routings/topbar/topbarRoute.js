
import React from "react";
import { Text,View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs'
import Screen1 from "./Screen1"
import Screen2 from "./Screen2"
import Screen3 from "./Screen3"

import Icon from 'react-native-vector-icons/Entypo'
import Icon1 from 'react-native-vector-icons/AntDesign'
const TopbarRoute = () =>{
    const TopBar = createMaterialTopTabNavigator();
    return(
        // <NavigationContainer>
            <TopBar.Navigator
                screenOptions={({route}) => ({
                    tabBarLabel:({color}) => (
                        <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
                            {route.name === "Login" ? <Icon name="login" color={color} size={28} /> : <></>}
                            {route.name === "Signup" ? <Icon1 name="team" color={color} size={28} /> : <></>}
                            {/* {route.name === "Screen3" ? <Icon name="phone" color={color} size={28} /> : <></>} */}
                            <Text style={{color:color}}>{route.name}</Text>
                        </View>
                    ),
                    tabBarActiveTintColor:"white",
                    tabBarInactiveTintColor:'rgb(179, 176, 176)',
                    tabBarStyle:{
                        backgroundColor:"#1E3A5F"
                    },
                    tabBarIndicatorStyle:{
                        backgroundColor:"white",
                        height:4
                    },
                    // tabBarPressColor:"#128c76",  
                  
                    // tabBarShowLabel:true
                })}
            >
                <TopBar.Screen name="Login" component={Screen1} />
                <TopBar.Screen name="Signup" component={Screen2} />
                {/* <TopBar.Screen name="Screen3" component={Screen3} /> */}
            </TopBar.Navigator>
        // </NavigationContainer>
    )
}
export default TopbarRoute