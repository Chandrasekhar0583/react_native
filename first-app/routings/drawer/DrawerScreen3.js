import React from "react";
import { View,Text } from "react-native";
import { Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
const DrawerScreen3 = () =>{
    const navigation = useNavigation();
    // const Fun=()=>{
    //     navigation.navigate('')
    // }
    return(
        <View style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100%"}}>
            <Text style={{fontSize:25,color:"#1E3A5F"}}>Screen3</Text>
            <Button mode="contained" style={{width:200,backgroundColor:"#1E3A5F"}}  >Move to Sign up</Button>
        </View>
    )

}
export default DrawerScreen3;