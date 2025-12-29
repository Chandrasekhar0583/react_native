import { useRef,useState } from "react";
import { View, Animated, StyleSheet } from "react-native";
import { Button } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
export function Animation() {
    const change = useRef(new Animated.Value(0)).current;
    const color = useRef(new Animated.Value(0)).current;
    // const [flag,SetFlag] =
    const Fun=()=>{
        Animated.timing(change,{
            toValue:100,
            duration:3000,
            useNativeDriver:false,
        }).start(()=>{
            Animated.timing(change,{
                toValue:0,
                duration:3000,
                useNativeDriver:false
            }).start()
        })
        Animated.timing(color,{
            toValue:100,
            duration:3000,
            useNativeDriver:false,
        }).start(()=>{
            Animated.timing(color,{
                toValue:0,
                duration:3000,
                useNativeDriver:false
            }).start()
        })
    }
const mapping = color.interpolate({
    inputRange:[0,100],
    outputRange:['red','black']
})
    return (
        <SafeAreaView style={styles.main}>
            <Animated.View style={[styles.container,{left:change,backgroundColor:mapping}]}></Animated.View>
            <Button mode="contained"
            onPress={()=>Fun()}
            >
                click me
            </Button>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create(
    {
        main: {
            height:"100svh",
            width:"100%"
    },
    container:{
        height:100,
        width:200,
        backgroundColor:"rgb(250, 3, 3)",
        // left:0
    }
    }
)