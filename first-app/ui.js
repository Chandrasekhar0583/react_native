import { StatusBar } from "expo-status-bar";
import { View,ScrollView ,Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Modal  from "react-native-modal";
import { useState } from "react";
import { Button } from "react-native-paper";
import Toast from "react-native-toast-message";

function Toastshow()
{
    console.log("cominggg")
Toast.show({
    type:"success",
    text1:"hai",
    text2:"succesfully logged in",
    position:"center",
    topOffset:100
})
}
export function Ui()
{
    const [show,setShow] = useState(false);
    return(
        <View>
            <Modal
            isVisible={show}
            backdropOpacity={0.5}
            animationIn="bounceIn"
            animationInTiming={2000}
            animationOut="bounceOut"
            animationOutTiming={2000}
            onBackdropPress={()=>setShow(false)}
            ><Text style={{color:"black",textAlign:"center",backgroundColor:"white",fontSize:30}}>hai</Text></Modal>
            <Button mode="contained" icon="home" onPress={()=>setShow(!show)}>press me</Button>
            <Button mode="contained" onPress={Toastshow} >Showtoast</Button>
            <Toast ref={(ref) => Toast.setRef(ref)} />
        </View>
    )
}