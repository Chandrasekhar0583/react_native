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
        navigation.navigate('Login')
    }
    return(
         <View style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100%"}}>
                    <Text style={{fontSize:25,color:"#1E3A5F"}}>Sign Up</Text>
                    <Button mode="contained" style={{width:200,backgroundColor:"#1E3A5F"}}  onPress={Fun} >Move to  Login</Button>
        </View>
    )

}
export default Screen4;