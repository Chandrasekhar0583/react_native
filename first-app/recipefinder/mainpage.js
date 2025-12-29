import React from "react";
import { View, Text } from "react-native";
import LoginSignupScreen from "./loginpage";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./home";
import MainDrawer from "./drawermenu";
import RecipeView from "./recipeview";

const RecipeFinder = () => {
  const Stack = createStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: 'white',
          },
          headerTintColor: "#1E3A5F",
          headerTitleAlign: "center",
          headerTitleStyle: {
            color: '#1E3A5F',
            fontWeight: '900',
            fontSize: 30,
          },
          headerShown:false
        }}>
        
        {/* Login screen */}
        <Stack.Screen
          name="login"
          options={{ headerShown: false }}
          component={LoginSignupScreen}
        />

        {/* Main Drawer after login */}
        <Stack.Screen 
          name="drawer"
          options={{ headerShown: false }}
          component={MainDrawer}
        />
        <Stack.Screen 
          name="recipeview"
          options={{ headerShown: false }}
          component={RecipeView}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RecipeFinder;
