import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import DrawerScreen1 from "./DrawerScreen1";
import DrawerScreen2 from "./DrawerScreen2";
import DrawerScreen3 from "./DrawerScreen3";


export default function MainDrawer() {
    const Drawer = createDrawerNavigator();
    return (
        <NavigationContainer>
            <Drawer.Navigator
                screenOptions={({ route }) => ({
                    drawerActiveBackgroundColor: "#1E3A5F",
                    drawerActiveTintColor: "white",
                    drawerPosition:"right",
                    drawerStyle:{
                        backgroundColor:"rgb(162, 162, 162)"
                    },
                    drawerLabelStyle: {
                        fontSize: 20,
                    },
                    headerStyle:{
                        backgroundColor:"#1E3A5F"
                    },
                    headerTintColor:"white",
                    headerTitleAlign:"center",
                    headerShown:false,
                    drawerIcon: ({ focused, color }) => {
                        let iconname;
                        if (route.name === "Home") {
                            iconname = focused ? "home" : "home-outline";
                        }
                        else if (route.name === "Events") {
                            iconname = focused ? "apps" : "apps-outline";
                        }
                        else if (route.name === "Profile") {
                            iconname = focused ? "person" : "person-outline";
                        }
                        return <Icon name={iconname} color={color} size={20} />;
                    }
                })
                }>
                <Drawer.Screen name="Home" component={DrawerScreen1} />
                <Drawer.Screen name="Events" component={DrawerScreen2} />
                <Drawer.Screen name="Profile" component={DrawerScreen3} />
            </Drawer.Navigator>
        </NavigationContainer>

    )
}