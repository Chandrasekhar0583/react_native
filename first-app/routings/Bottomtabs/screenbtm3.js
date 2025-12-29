import React, { use } from "react";
import { View ,Text} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native-paper";
export const Screenbtm3 = () => {
    const navigation = useNavigation()
    const Fun=()=>{
        navigation.navigate("profile")
    }
    return (
        <View style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100%"}}>
                   <Text style={{fontSize:25,color:"#1E3A5F"}}>Profile</Text>
                   <Button mode="contained" style={{width:200,backgroundColor:"#1E3A5F"}}  onPress={Fun} >Move to NewPage</Button>
        </View>
    )
}