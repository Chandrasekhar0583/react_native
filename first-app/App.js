import { StatusBar } from "expo-status-bar";
import { ScrollView, View, StyleSheet, Image, Text, FlatList } from "react-native";
import { Table, Row, Rows ,Col, TableWrapper,Cell} from "react-native-table-component";
import Table1 from "./table";
import Table2 from "./tables2";
import Profiles from "./profiletask";
import SignUp from "./logintask"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { Default } from "./basic";
import { Ui } from "./ui";
import { Thub } from "./thubapp";
import { Animation } from "./animation";
import RouteStack from "./routings/stack/stackRoute";
import TopbarRoute from "./routings/topbar/topbarRoute";
import ScreenBtm  from "./routings/Bottomtabs/screenbtm";
import RouteTask from "./routings/task/thubnavigationtask";
import MainDrawer from "./routings/drawer/maindrawer";
import Gallery from "./gallery";
import Sending from "./sending";
import Camera from "./capture";
import Notify from "./notifications";
import RecipeFinder from "./recipefinder/mainpage";
export default function App()
{
  return(
    <SafeAreaView style={{width:"100%",height:"100%"}}>
    <RecipeFinder/>
    <RouteTask/>
    </SafeAreaView>
  );
}




