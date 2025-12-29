import React from "react";
import { View,Text } from "react-native";
import { Button } from "react-native-paper";
import { useNavigation,useRoute } from "@react-navigation/native";
import { use } from "react";

const Screen4 = () =>{
    const navigation  = useNavigation()
    const route = useRoute();
    console.log(route)
    const Fun=()=>{
        navigation.navigate('Screen5')
    }
    const Fun1=()=>{
        navigation.navigate('Screen3')
    }
    return(
        <View>
            <Text>Screen 4</Text>
            <Button mode="contained" onPress={Fun}>Move to Screen 5</Button>
            {/* <Button mode="contained" onPress={Fun1}>Move to Screen 3</Button> */}
        </View>
    )

}
export default Screen4;