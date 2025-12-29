import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/FontAwesome";

// ✅ Static Recipe Data
const recipe = {
  name: "Avakai Chicken Biryani",
  image: require(".././assets/Assets/Assets/Items_Screen/biryani.jpg"),
  rating: 5,
  ingredients: [
    "🍗 Chicken",
    "🍚 Rice",
    "🌶 Spices",
    "🧄 Garlic",
    "🧅 Onion",
    "🧂 Salt",
  ],
  procedure: [
    "1. Marinate chicken with spices.",
    "2. Cook rice with masala.",
    "3. Layer chicken and rice.",
    "4. Dum cook for 20 mins.",
  ],
};

const RecipeView = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      {/* Recipe Image */}
      <Image source={recipe.image} style={styles.image} />

      {/* Recipe Name */}
      <Text style={styles.title}>{recipe.name}</Text>

      {/* Rating */}
      <View style={styles.ratingContainer}>
        {[...Array(5)].map((_, index) => (
          <Icon
            key={index}
            name="star"
            size={24}
            color={index < recipe.rating ? "gold" : "gray"}
          />
        ))}
      </View>

      {/* Ingredients Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {recipe.ingredients.map((item, index) => (
          <Text key={index} style={styles.text}>{item}</Text>
        ))}
      </View>

      {/* Procedure Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Procedure</Text>
        {recipe.procedure.map((step, index) => (
          <Text key={index} style={styles.text}>{step}</Text>
        ))}
      </View>

      {/* Like & Dislike */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="thumbs-up" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="thumbs-down" size={30} color="white" />
        </TouchableOpacity>
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>⬅ Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222325",
    padding: 15,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "rgb(253, 144, 3)",
    textAlign: "center",
    marginVertical: 10,
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  section: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "rgb(253, 144, 3)",
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    color: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
  },
  iconButton: {
    padding: 10,
    backgroundColor: "rgb(253, 144, 3)",
    borderRadius: 10,
  },
  backButton: {
    marginTop: 20,
    alignItems: "center",
  },
  backText: {
    fontSize: 18,
    color: "white",
    textDecorationLine: "underline",
  },
});

export default RecipeView;
