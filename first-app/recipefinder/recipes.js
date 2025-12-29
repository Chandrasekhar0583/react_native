import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    TextInput,
    Platform,
    StatusBar
} from 'react-native';
import RecipeView from './recipeview';
import { useNavigation } from '@react-navigation/native';

const dishes = [
    {
        id: 1,
        name: 'Avakai Chicken Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 5,
        region: 'Andhra Pradesh'
    },
    {
        id: 2,
        name: 'Pot Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 5
    },
    {
        id: 3,
        name: 'Chicken Dum Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 4.5
    },
    {
        id: 4,
        name: 'Butter Chicken Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 5
    },
    {
        id: 5,
        name: 'Chicken 65 Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 4
    },
    {
        id: 6,
        name: 'Godugupalle Rayala Biryani',
        image: require('.././assets/Assets/Assets/Items_Screen/biryani.jpg'),
        rating: 4.5
    }
];

export default function RecipeCard() {
    const navigation = useNavigation()
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredDishes, setFilteredDishes] = useState(dishes);

    const handleSearch = (text) => {
        setSearchQuery(text);
        const filtered = dishes.filter(dish =>
            dish.name.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredDishes(filtered);
    };

    const renderDishItem = ({ item }) => (
        <TouchableOpacity style={styles.dishCard} onPress={()=>(navigation.navigate("recipeview"))}>
            <Image source={item.image} style={styles.dishImage} />
            <View style={styles.dishDetails}>
                <Text style={styles.dishName}>{item.name}</Text>
                <View style={styles.ratingContainer}>
                    {[1, 2, 3, 4, 5].map((_, index) => (
                        <Text
                            key={index}
                            style={[
                                styles.starRating,
                                index < Math.floor(item.rating) ? styles.filledStar : styles.emptyStar
                            ]}
                        >
                            ★
                        </Text>
                    ))}
                </View>
                {item.region && (
                    <Text style={styles.regionText}>{item.region}</Text>
                )}
            </View>
            <TouchableOpacity style={styles.likeButton}>
                <Text style={styles.likeIcon}>♡</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <TouchableOpacity style={styles.searchIcon}>
                    <Text style={styles.searchIconText}>🔍</Text>
                </TouchableOpacity>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Type Here"
                    value={searchQuery}
                    onChangeText={handleSearch}
                    placeholderTextColor="#888"
                />
                <TouchableOpacity style={styles.favoriteIcon}>
                    <Text style={styles.favoriteIconText}>♥</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredDishes}
                renderItem={renderDishItem}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContainer}
            />

            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#000'
    },
    searchIcon: {
        padding: 10
    },
    searchIconText: {
        fontSize: 20,
        color: 'white'
    },
    searchInput: {
        flex: 1,
        backgroundColor: '#333',
        color: 'white',
        borderRadius: 10,
        padding: 10,
        marginHorizontal: 10
    },
    favoriteIcon: {
        padding: 10
    },
    favoriteIconText: {
        fontSize: 20,
        color: 'red'
    },
    listContainer: {
        paddingHorizontal: 10
    },
    row: {
        justifyContent: 'space-between'
    },
    dishCard: {
        backgroundColor: '#222',
        borderRadius: 15,
        width: '48%',
        marginBottom: 15,
        overflow: 'hidden'
    },
    dishImage: {
        width: '100%',
        height: 150,
        resizeMode: 'cover'
    },
    dishDetails: {
        padding: 10
    },
    dishName: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold'
    },
    ratingContainer: {
        flexDirection: 'row',
        marginVertical: 5
    },
    starRating: {
        fontSize: 18
    },
    filledStar: {
        color: 'gold'
    },
    emptyStar: {
        color: 'gray'
    },
    regionText: {
        color: '#FF6B00',
        fontSize: 12
    },
    likeButton: {
        position: 'absolute',
        top: 10,
        right: 10
    },
    likeIcon: {
        color: 'white',
        fontSize: 20
    },
    addButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#FF6B00',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center'
    },
    addButtonText: {
        color: 'white',
        fontSize: 30,
        fontWeight: 'bold'
    }
});