import React from "react";
import { View,Text, Image   } from "react-native";
import { Button } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";


const Gallery = ()=>{
    const [image,setImage] = useState(null);
    const OpenGallery = async() =>{
        const {status} = await ImagePicker.getMediaLibraryPermissionsAsync();
        if(status === 'granted')
        {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaType: ImagePicker.MediaTypeOptions.All,
                allowsEditing : true,
                quality : 1,
            })
            console.log(result);
            setImage(result.assets[0].uri);
        }
        else{
            alert('give permission to media')
        }
    }
    return (
        <View>
            {/* <Text>hai</Text> */}
            <Button mode="contained" onPress={OpenGallery}>open gallery</Button>
            {image?
            <Image style={{height:200,width:200}} source={{uri:image}}/>:<Text>no photo</Text>
        }
        </View>
    )
}
export default Gallery;