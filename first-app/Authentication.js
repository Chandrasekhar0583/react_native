import React from "react";
import {View,Text} from "react-native";
import { Button } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import * as LocalAuthencator from "expo-local-authentication";
import { useEffect } from "react";


const Authentication = ()=>{
    const navigation = useNavigation();
    const Unlock = async()=>{
        const status = await LocalAuthencator.hasHardwareAsync();
        if(status)
        {
            const result = await LocalAuthencator.isEnrolledAsync();
            if(result)
            {
                const launch = await LocalAuthencator.authenticateAsync({
                    promptMessage:"Unclock app"
                });
                console.log(launch);
                if(launch.success)
                {
                    navigation.navigate('Technical Hub')
                }
                else {
                    alert("tappu ")
                }
            }
        }
    }
    useEffect(()=>{
        Unlock()
    },[]);
    return(<></>
    )
}
export default Authentication;