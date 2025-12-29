import React from "react";
import { View,Text } from "react-native";
import { Button } from "react-native-paper";
import { useNavigation,useRoute } from "@react-navigation/native";
const Screen3 = () =>{
     const navigation = useNavigation()
    // const Fun=()=>{
    //     navigation.navigate('Screen4');
    // }
    return(
        <View>
            <Text>Screen 3</Text>
            {/* <Button mode="contained" onPress={Fun}>Move to Screen 4</Button> */}
        </View>
    )
}
export default Screen3;