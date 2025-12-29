import { StatusBar } from "expo-status-bar";
import { View,Text,StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import  Icon  from "react-native-vector-icons/Entypo";
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/Entypo';
import LottieView from "lottie-react-native";
export function Default()
{
    return(
        <View style={StyleSheet.main}>
        <StatusBar backgroundColor="red" style="light" hidden={false}/>
        <SafeAreaView>
            <Text>hai</Text>
            <Text>hai</Text>
            <Text>hai</Text>
        <Icon name="mail" size={60} color="rgb(243, 9, 9)"/>
        <Icon name="home" size={60} color="rgb(243, 9, 9)"/>
        <Icon1 name="key" size={66} color="rgb(235, 13, 13)" />
        {/* <LottieView 
        source={require("./assets/animation.json")} autoPlay  style={styles.lottie}
        /> */}
        <LottieView 
        source={require("./assets/lottie.json")} autoPlay loop style={styles.lottie}
        />
        </SafeAreaView>
        </View>
    )
}
const styles=StyleSheet.create({
    main:{
        height:"100%",
        width:"100%",
    },
    lottie:{
        height:200,
        width:200,
    }
})