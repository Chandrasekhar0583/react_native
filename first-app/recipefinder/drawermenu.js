import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Home from "./home";
import RecipeList from "./recipes";

export default function MainDrawer() {
    const Drawer = createDrawerNavigator();

    return (
        <Drawer.Navigator
            screenOptions={({ route }) => ({
                drawerActiveBackgroundColor: "#222325",
                drawerActiveTintColor: "white",
                drawerPosition: "right",
                drawerStyle: {
                    backgroundColor: "rgb(253, 144, 3)",
                },
                drawerLabelStyle: {
                    fontSize: 20,
                },
                headerStyle: {
                    backgroundColor: "#222325",
                },
                headerShown:false,
                headerTintColor: "white",
                headerTitleAlign: "center",
                drawerIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === "Home") {
                        iconName = focused ? "home" : "home-outline";
                    }
                    return <Icon name={iconName} color={color} size={size || 20} />;
                },
            })}
        >
            <Drawer.Screen name="Home" component={Home} />
            <Drawer.Screen name="recipe" component={RecipeList} />
        </Drawer.Navigator>
    );
}
