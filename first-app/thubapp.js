import { View, Text, Image, StyleSheet, FlatList, Dimensions, ScrollView, Touchable, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Button, TouchableRipple } from "react-native-paper";
import Modal from "react-native-modal";
import Icon from 'react-native-vector-icons/Ionicons';
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/Entypo';
import Icon3 from 'react-native-vector-icons/FontAwesome';
import Icon4 from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts, Poppins_400Regular ,Poppins_700Bold} from '@expo-google-fonts/poppins';
import Svg, { Path } from "react-native-svg";


export function Thub() {
    let [fontsLoaded] = useFonts({
        Poppins_400Regular,
        Poppins_700Bold,
      });
      const [show,setShow] = useState(false);
    const [flag, SetFlag] = useState(false);
    const { height, width } = Dimensions.get("screen");
    const [dot, setDot] = useState(0);
    const [page, setPage] = useState(1);
    const [numColumns, setNumColumns] = useState(2);
    const slicks = [

        {
            src: require("./assets/hp.png"),
        },
        {
            src: require("./assets/owl.png"),
        },
        {
            src: require("./assets/walmart.png"),
        },
        {
            src: require("./assets/thubposter.jpg"),
        },
    ]
    const data = [
        {
            IconName: "home",
            name: "Home",
        },
        {
            IconName: "setting",
            name: "Settings",
        },
        {
            IconName: "notification",
            name: "Notification",
        },
        {
            IconName: "carryout",
            name: "Schedule",
        }, {
            IconName: "idcard",
            name: "Profile",
        }, {
            IconName: "contacts",
            name: "Contacts",
        }, {
            IconName: "dashboard",
            name: "Dashboard",
        }, {
            IconName: "edit",
            name: "Edit",
        }
        , {
            IconName: "menu-fold",
            name: "Menu",
        }, {
            IconName: "form",
            name: "Form",
        }, {
            IconName: "bulb1",
            name: "Ideas",
        },
        {
            IconName: "layout",
            name: "Format",
        }
    ]
    const events = [
        {
            src: require("./assets/owl.png"),
            name: "OWL CODER 4.0",
            des: "Owl Coder is a night-time program that helps you master Data Structures and Algorithms (DSA). Perfect for night owls, it offers focused, productive coding sessions to sharpen your problem-solving skills."
        },
        {
            src: require("./assets/walmart.png"),
            name: "PEGA",
            des: "The Pega Course provides hands-on training on building enterprise applications using Pega's BPM and Case Management features. It equips you with the skills to design, develop, and manage Pega solutions."
        },
        {
            src: require("./assets/hp.png"),
            name: "Service Now",
            des: "The ServiceNow Course teaches you to automate business processes and workflows using the ServiceNow platform, helping you build and manage IT services efficiently."
        },
    ]
    const hook = (event) => {
        const x = event.nativeEvent.contentOffset.x;
        const z = Math.round(x / width);
        setDot(z);
    }
    const boxes = [
        {
            src: require("./assets/thub/1.jpg"),
            name: "Courses",
            num: 11,
            status: "Enrolled"
        },
        {
            src: require("./assets/thub/2.jpg"),
            name: "Coding Profiles",
            num: "700",
            status: "Solved"
        },
        {
            src: require("./assets/thub/3.jpg"),
            name: "Skill PassPort",
            num: "00",
            status: ""
        },
        {
            src: require("./assets/thub/4.jpg"),
            name: "J Path",
            num: "0",
            status: "Eligible"
        },
        {
            src: require("./assets/thub/5.jpg"),
            name: "Status",
            num: "",
            status: "Active"
        },
        {
            src: require("./assets/thub/6.jpg"),
            name: "V Cards",
            num: "1",
            status: "Total"
        },
    ]
    const pages = [
        <ScrollView id={1} style={styles.main1}  >
            <Text style={{ color: "black", fontSize: 22, marginLeft: 10 ,}}>
                Welcome, Chandra Sekhar
            </Text>
            <Image resizeMode="contain" style={styles.img} source={require("./assets/thubposter.jpg")} />
            <View style={styles.bar}>
                <Text style={{ fontSize: 23, color: "#ffd700", width: 260, paddingLeft: 10 }}>Categories</Text>
                <Button
                    textColor="rgb(51, 136, 2)"
                    style={{ width: 100 }}
                    onPress={() => SetFlag(!flag)}>
                    {
                        flag ?
                            <Text style={{ fontSize: 15 }}>More
                                <Icon1 name="down" size={15} color="rgb(51, 136, 2) " />
                            </Text>
                            :
                            <Text style={{ fontSize: 15 }}>Less
                                <Icon1 name="up" size={15} color="rgb(51, 136, 2) " />
                            </Text>
                    }
                </Button>
            </View>
            <FlatList
                data={!flag ? data : data.slice(0, 8)}
                style={styles.list}
                numColumns={4}
                scrollEnabled={false}
                renderItem={({ item }) => (
                    <View style={styles.iconmain}>
                        <View style={styles.icons}>
                            <Icon1 size={25} color="rgb(248, 249, 247)" name={item.IconName} />
                        </View>
                        <Text >{item.name}</Text>
                    </View>
                )}
            />
            <FlatList
                data={slicks}
                style={{ width }}
                renderItem={({ item }) => (
                    <View style={{ width: width, height: 180, justifyContent: "center", alignItems: "center", }}>
                        <View style={{ width: "95%", height: "90%", borderRadius: 15, overflow: "hidden" }}>
                            <Image
                                source={item.src}
                                style={{ width: "100%", height: "100%", }}
                                resizeMode="stretch"
                            />
                        </View>
                    </View>
                )}
                horizontal
                pagingEnabled={true}
                showsHorizontalScrollIndicator={false}
                onScroll={(event) => hook(event)}
            />
            <FlatList
                data={slicks}
                style={styles.dots}
                renderItem={({ item, index }) => (
                    index == dot ?
                        <View style={{ width: 30, height: 10, borderWidth: 1, borderRadius: 100, margin: 3, backgroundColor: "rgb(51, 136, 2)" }}></View> :
                        <View style={{ width: 10, height: 10, borderWidth: 1, borderRadius: 100, margin: 3, backgroundColor: "rgb(154, 154, 154)" }}></View>
                )}
                horizontal
                scrollEnabled={false}
                justifyContent="center"
                alignItems="center"
                showsHorizontalScrollIndicator={false}
            />
        </ScrollView>
        ,
        <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={true} style={styles.main1}  >
            <View style={{ width: width, height: "100%", alignItems: "center" }}>
                <FlatList
                    scrollEnabled={false}
                    alignItems="center"
                    justifyContent="center"
                    data={events}
                    style={{ width: width, height: "100%", }}
                    renderItem={({ item }) => (
                        <View style={[styles.cards, { width: 330 }]}>
                            <Image resizeMode="cover" style={{ width: "100%", height: 150 }} source={item.src} />
                            <Text style={{ fontSize: 20, marginLeft: 5 }}>{item.name}</Text>
                            <Text style={{ marginLeft: 5 }}>{item.des}</Text>
                        </View>
                    )}
                />
            </View>
        </ScrollView>,
        <ScrollView id={3} style={styles.main1}  >
            <Modal
            isVisible={show}
            backdropOpacity={0.5}
            animationIn="fadeIn"
            animationInTiming={500}
            animationOut="fadeOut"
            animationOutTiming={500}
            onBackdropPress={()=>setShow(!show)}
            paddingLeft={12}
            >
                <View style={{width:300,height:250,backgroundColor:"white",borderRadius:20,alignItems:"center"}}>
                    <Image resizeMode="center" style={{width:"100%",height:150}} source={require("./assets/thub/TH.jpg")} />
                    <View style={{width:300,height:30,flexDirection:"row",justifyContent:"center",columnGap:27}}>
                        <Icon name="call" size={20} color="rgb(249, 204, 25)"/><Text style={{fontSize:18}}>+91 83 43 81 81 81</Text>
                    </View>
                    <View style={{width:300,height:30,flexDirection:"row",justifyContent:"center",columnGap:27}}>
                        <Icon2 name="mail" size={20} color="rgb(249, 204, 25)"/><Text style={{fontSize:18}}>support@technicalhub.io</Text>
                    </View>
                </View>
            </Modal>
            <View style={styles2.head}>
                <TouchableOpacity onPress={()=>setShow(!show)}>
                    <Image style={{ width: 38, height: 38 }} source={require("./assets/tlogo.jpg")} />
                </TouchableOpacity>
                <TouchableOpacity>
                    <Icon4 name="logout" size={29} color="rgb(255, 255, 255)" />
                </TouchableOpacity>
            </View>
            <View style={styles2.profile}>
                <View style={styles2.dp}>
                    <Image resizeMode="contain" style={{ height: "100%", width: "100%" }} source={require("./assets/boy.png")} />
                </View>
                <View style={styles2.box}>
                    <Text style={{ fontSize: 18, fontWeight: 800 }}>MAJJI CHANDRASEKHAR</Text>
                    <Text style={{}}>22A91A0583</Text>
                    <Text style={{}}>22a91a0583@aec.edu.in</Text>
                    <Text style={{}}>+91 6309430144</Text>
                </View>
            </View>
            <Svg height="200" width="100%" viewBox="0 0 1440 320" style={styles2.svg}>
                <Path
                    fill="rgb(22, 146, 26)"
                    d="M0,160L48,165.3C96,171,192,181,288,160C384,139,480,85,576,96C672,107,768,181,864,208C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                />
            </Svg>
            <FlatList
                scrollEnabled={false}
                numColumns={numColumns}
                key={numColumns}
                data={boxes}
                justifyContent="center"
                alignItems="center"
                style={styles2.mainbox}
                renderItem={({ item }) => (
                    <View style={{ width: 180, height: 140, justifyContent: "center", alignItems: "center" }}>
                        <View style={styles2.dabba}>
                            <Text style={{ fontSize: 20, color: "rgb(53, 165, 57)" }}>{item.name}</Text>
                            <View style={{ width: "90%", height: "85%", alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
                                <View style={{ justifyContent: "center" }}>
                                    <Text style={{ fontSize: 22, color: "rgb(42, 99, 44)" }} >{item.num}</Text>
                                    <Text style={{ fontSize: 16, color: "rgb(53, 165, 57)" }}>{item.status}</Text>
                                </View>
                                <Image style={{ width: 60, height: 60 }} source={item.src} />
                            </View>
                        </View>
                    </View>
                )}
            />

        </ScrollView>
    ]
    return (
        <SafeAreaView style={styles.main}>
            {
                page != 3 ? <View style={styles.logo}>
                    <Text style={styles.logotxt}>Technical Hub</Text>
                    <Icon size={22} name="notifications" color="#ffd700" />
                </View> : <View></View>
            }

            {pages[page - 1]}
            <View style={styles.footer}>
                {page == 1 ? <TouchableOpacity onPress={() => setPage(1)} style={styles.foot} >
                    <Icon size={28} color="rgb(51, 136, 2)" name="home-sharp" />
                    <Text style={{ color: " rgb(51,136,2)" }}>Home</Text>
                </ TouchableOpacity> :
                    <TouchableOpacity onPress={() => setPage(1)} style={styles.foot} >
                        <Icon size={28} color="rgb(51, 136, 2)" name="home-outline" />
                        <Text style={{ color: " rgb(51,136,2)" }}>Home</Text>
                    </ TouchableOpacity>
                }
                {page == 2 ? < TouchableOpacity onPress={() => setPage(2)} style={styles.foot}>
                    <Icon3 size={28} color="rgb(51, 136, 2)" name="calendar" />
                    <Text style={{ color: " rgb(51,136,2)" }}>Events</Text>
                </ TouchableOpacity> :
                    < TouchableOpacity onPress={() => setPage(2)} style={styles.foot}>
                        <Icon3 size={28} color="rgb(51, 136, 2)" name="calendar-o" />
                        <Text style={{ color: " rgb(51,136,2)" }}>Events</Text>
                    </ TouchableOpacity>}
                {page == 3 ?
                    < TouchableOpacity onPress={() => setPage(3)} style={styles.foot}>
                        <Icon3 size={28} color="rgb(51, 136, 2)" name="user" />
                        <Text style={{ color: " rgb(51,136,2)" }}>Profile</Text>
                    </ TouchableOpacity> :
                    < TouchableOpacity onPress={() => setPage(3)} style={styles.foot}>
                        <Icon3 size={28} color="rgb(51, 136, 2)" name="user-o" />
                        <Text style={{ color: " rgb(51,136,2)" }}>Profile</Text>
                    </ TouchableOpacity>}

            </View>
        </SafeAreaView>
    );
}
const styles2 = StyleSheet.create({
    dabba: {
        width: "90%",
        height: "90%",
        boxShadow: "0 1 1 1 rgb(211, 213, 209)",
        borderRadius: 15,
        justifyContent: "center",
        padding: 13,
        justifyContent: "space-between"
    },
    head: {
        height: 60,
        width: "100%",
        flexDirection: "row",
        padding: 10,
        justifyContent: "space-between",
        alignItems: "center", backgroundColor: "rgb(22, 146, 26)"
    },
    profile: {
        height: 140,
        width: "100%",
        backgroundColor: "rgb(22, 146, 26)",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
    },
    svg: {
        position: "absolute",
        top: 130,
    },
    dp: {
        height: 130,
        width: 130,
        borderRadius: 100,
        backgroundColor: "rgb(214, 214, 214)"
    },
    mainbox: {
        width: "100%",
        height: 460,
        marginTop: 40
    }
})
const styles = StyleSheet.create({
    main: {
        width: "100%",
        height: 825,
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    text:{
        fontFamily:"Poppins_700Bold",

    },
    main1: {
        width: "100%",
        height: 600,
    },
    logo: {
        width: "100%",
        backgroundColor: "rgb(51, 136, 2)",
        height: 50,
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    logotxt: {
        width: "86%",
        textAlign: "center",
        fontSize: 26,
        color: "rgb(255, 255, 255)",
    },
    img: {
        height: 160,
        width: "100%",

    },
    bar: {
        display: "flex",
        flexDirection: "row",
        width: "100%",
        height: 40,
    },
    icons: {
        height: 50,
        width: 50,
        borderRadius: 50,
        backgroundColor: " rgb(51, 136, 2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    iconmain: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: 90,
        width: 90,
    },
    list: {
        width: "100%",
    },
    footer: {
        height: 50,
        width: "90%",
        display: "flex",
        justifyContent: "space-between",
        flexDirection: "row",
    },
    foot: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",

    },
    dots: {
        width: "100%",
        height: 20,
        display: "flex",
    },
    cards:
    {
        width: "90%", height: 270,
        backgroundColor: "rgb(228, 225, 225)",
        marginVertical: 40,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "1 2 2 rgb(104, 96, 96)"
    }
})