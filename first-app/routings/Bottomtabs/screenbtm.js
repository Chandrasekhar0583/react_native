import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import  Icon from "react-native-vector-icons/Ionicons";
import { Screenbtm2 } from "./screenbtm2";
import { Screenbtm3 } from "./screenbtm3";
import { Screenbtm1 } from "./screenbtm1";

const ScreenBtm=() =>{
    const BottomTabs = createBottomTabNavigator();
    return (
        // <NavigationContainer>
            <BottomTabs.Navigator
            screenOptions={({route})=>({
                // headerShown:false,
                tabBarActiveTintColor:"#1E3A5F",
                tabBarInactiveTintColor:"rgb(179, 176, 176)",
                tabBarIcon:({focused,color})=>
                    {
                    var iconname;
                    if(route.name==="Home")
                    {
                        iconname=focused?"home":"home-outline";
                    }
                     else if(route.name==="Events")
                    {
                        iconname=focused?"apps":"apps-outline";
                    }
                    else if(route.name==="Profile")
                    {
                        iconname=focused?"person":"person-outline";
                    }
                    return <Icon name={iconname} color={color} size={28}/>;
                },
                tabBarStyle:{
                    height:60,
                },
                tabBarLabelStyle:{
                    fontSize:15
                },
                // headerTitle:"",
                // headerTitleI:()=>{
                //    return <Icon name={"chatbubbles-sharp"} color={"white"} size={28}/>
                // },
                headerTitleAlign:"center",
                headerStyle:{
                    backgroundColor:"#1E3A5F",
                },
                headerTitleStyle:{
                    color:"white"
                },
                // headerLeft:()=>{
                //    return <Icon name="home" color="white" size={28}/>
                // },
                // tabBarH
            })
            }
            >
                <BottomTabs.Screen name="Home" component={Screenbtm1} />
                <BottomTabs.Screen name="Events" component={Screenbtm2} />
                <BottomTabs.Screen  name="Profile" component={Screenbtm3} />
            </BottomTabs.Navigator>
        // </NavigationContainer>
    )
}
export default ScreenBtm;
