import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const Home = () => {
    const navigation = useNavigation();
    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.header}>
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/logo1.png')} style={styles.logo} />
                    <Text style={styles.slogan}>FOOD IS DIVINE!</Text>
                    <View style={styles.icons}>
                        <Icon name="heart" size={24} color="white" style={styles.icon} />
                        <Icon name="share" size={24} color="white" style={styles.icon} />
                        <Icon name="bars" size={20} color="#fff" onPress={() => navigation.openDrawer()} />
                        {/* Bars Icon with Navigation */}
                        {/* <TouchableOpacity onPress={() => navigation.navigate('ItemsScreen')}>
                            <Icon name="bars" size={24} color="white" style={styles.icon} />
                        </TouchableOpacity> */}
                    </View>
                </View>

                {/* Main Text */}
                <View style={styles.textContainer}>
                    <Text style={styles.mainText}>Make Your</Text>
                    <Text style={styles.highlightText}>DREAM FOOD</Text>
                    <Text style={styles.mainText}>With Us</Text>
                </View>

                {/* Food Images */}
                <View style={styles.foodContainer}>
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/burger1.png')} style={styles.foodImage} />
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/biriyani2.png')} style={styles.foodImage} />
                </View>

                {/* Enlarged Image */}
                <View style={styles.largeImageContainer}>
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/girl2.png')} style={styles.largeImage} />
                </View>

                <View style={styles.foodContainer}>
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/icecream.png')} style={styles.foodImage} />
                    <Image source={require('.././assets/Assets/Assets/Home_Screen/pizza.png')} style={styles.foodImage} />
                </View>

                {/* User Images */}
                <View style={styles.userContainer}>
                    {[...Array(5)].map((_, index) => (
                        <Image key={index} source={require('.././assets/Assets/Assets/Home_Screen/girl.png')} style={styles.userImage} />
                    ))}
                </View>

                {/* Stats Section */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>500+</Text>
                        <Text style={styles.statLabel}>Reviews</Text>
                    </View>

                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>5K+</Text>
                        <Text style={styles.statLabel}>Comments</Text>
                    </View>
                </View>

                <Text style={styles.footerText}>2000+ Happy Users</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        width: '100%',
        alignItems: 'center',
        paddingBottom: 20,
    },
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '90%',
        paddingHorizontal: 10,
    },
    logo: {
        width: 50,
        height: 50,
    },
    slogan: {
        color: 'white',
        fontSize: 14,
    },
    icons: {
        flexDirection: 'row',
        gap:20
    },
    icon: {
        marginLeft: 15,
    },
    textContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    mainText: {
        color: 'white',
        fontSize: 28,
        textAlign: 'center',
    },
    highlightText: {
        color: 'orange',
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    foodContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '90%',
        marginTop: 30,
    },
    foodImage: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
    },
    largeImageContainer: {
        width: 250,
        height: 250,
        borderRadius: 120,
        backgroundColor: 'rgb(234, 69, 8)',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
    },
    largeImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    userContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    userImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginHorizontal: 5,
        borderWidth: 2,
        borderColor: 'orange',
    },
    footerText: {
        color: 'white',
        fontSize: 18,
        marginTop: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        width: '90%',
        marginTop: 40,
        paddingVertical: 10,
        backgroundColor: '#282828',
        borderRadius: 10,
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
        paddingVertical: 10,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
    },
    statLabel: {
        fontSize: 14,
        color: 'white',
        marginTop: 5,
    },
});

export default Home;