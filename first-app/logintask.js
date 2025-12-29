import { ScrollView, View, StyleSheet, Image, Text,TextInput,Form, FlatList,Button } from "react-native";
import { Table, Row, Rows ,Col, TableWrapper,Cell} from "react-native-table-component";
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/Entypo';
export default function SignUp()
{
    const myIcon = <Icon name="mail" size={26} color="rgb(255, 255, 255)" />;
    const myIcon1 = <Icon1 name="key" size={26} color="rgb(255, 255, 255)" />;
    return(
        <View style={SignUpStyles.main}>
            <Text style={SignUpStyles.head}>SIGN IN</Text>
            <View style={SignUpStyles.box}>
              <Text style={SignUpStyles.mail}>Email</Text>
                <View style={SignUpStyles.inputbar}>
                   {myIcon} <TextInput keyboardType="email" placeholder="enter your mail" style={{width:"80%",height:38,fontSize:14}} />
                </View>
              <Text style={SignUpStyles.mail}>Password</Text>
                <View style={SignUpStyles.inputbar}>
                   {myIcon1} <TextInput  keyboardType="password" secureTextEntry={true} placeholder="enter your mail" style={{width:"80%",height:35,fontSize:14}} />
                </View>
                <Text style={{textAlign:"right",color:"white"}}>forgot password?</Text>
                <Text style={{textAlign:"left",color:"white"}}>Remember me</Text>
                <Text  style={SignUpStyles.login}>Login</Text>
        </View>
        </View>
    );
}
const SignUpStyles = StyleSheet.create({
    login:{
        height:40,
        width:"100%",
        marginTop:4,
        backgroundColor:"rgb(255, 255, 255)",
        borderRadius:25,
        paddingTop:"1%",
        fontSize:20,
        color:"rgb(19, 203, 254)",
        textAlign:"center",
    },
    main:{
        height:"100%",
        width:"100%",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"rgb(59, 200, 255)",
        rowGap:8,
    },
    head:{
        color:"rgb(255, 255, 255)",
        fontSize:32,
        
    },
    box:{
        width:"70%",
        height:"30%",
        display:"flex",
        flexDirection:"column",
        rowGap:7
    },
    mail:{
        fontSize:20,
        color:"rgb(255, 255, 255)"
    },
    inputbar:{
        width:"100%",
        height:38,
        backgroundColor:" rgb(133, 207, 229)",
        // opacity:0.5,
        display:"flex",
        flexDirection:"row",
        borderRadius:10,
        // paddingLeftS:1,
        padding:4,
    }
});