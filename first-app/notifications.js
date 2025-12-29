import react,{useState,useEffect} from "react";
import { View,Text } from "react-native";
import { Button } from "react-native-paper";
import * as notifications from "expo-notifications";


const Notify = () =>{
    const [token,setToken] = useState();
    const TokenGenerate = async() =>{
        const {status} = await notifications.getPermissionsAsync();
        if(status == "denied")
        {
            const {status} = await notifications.requestPermissionsAsync();
           
        }
      else if(status=="granted")
            {
                const t = await notifications.getExpoPushTokenAsync();
                console.log(t);
                setToken(t);

            }

    }
    return(
        <View style={{flex:1}}>
            <View style={{flex:1,alignContent:"center"}}>
                <Button mode="contained" onPress={TokenGenerate} icon="bell" >Token</Button>
            </View>
            <View style={{flex:1,alignContent:"center"}}>
               {token?<Text>token</Text>:<Text>no token</Text>}
            </View>
        </View>
    )
}
export default Notify;