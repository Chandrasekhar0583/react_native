import React from "react";
import { View ,Text} from "react-native";
import { useNavigation } from "@react-navigation/native";
export const Screenbtm1 = () => {
    return (
        <View style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100%"}}>
            <Text style={{fontSize:25,color:"#1E3A5F"}}>Home Page</Text>
        </View>
    )
}