import React from "react";
import { View,Text, Image   } from "react-native";
import { Button } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";


const Sending = ()=>{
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
    const ShareFile = async()=>{
        const permission = await Sharing.isAvailableAsync();
        if(permission)
        {
            Sharing.shareAsync(image);
        }
        else{
            alert("give permission");
        }

    }
    const ShareFile2 = async()=>{
        const ImageURL = "https://www.cinejosh.com/newsimg/newsmainimg/mahesh-babu-balancing-activities-deftly-for-new-year-celebration_b_2712230242.jpg";
        const FileURL =`${ FileSystem.cacheDirectory}/Shared_image.png`;
        const {uri} = await FileSystem.downloadAsync(ImageURL,FileURL);
        const permission = await Sharing.isAvailableAsync();
        if(permission)
        {
            Sharing.shareAsync(uri);
        }
        else{
            alert("give permission");
        }

    }
    return (
        <View>
            <Button mode="contained" onPress={OpenGallery}>open gallery</Button>
            <Button mode="contained" onPress={ShareFile}>share file</Button>
            <Button mode="contained" onPress={ShareFile2}>share webfile</Button>
            {image?
            <Image style={{height:200,width:200}} source={{uri:image}}/>:<Text>no photo</Text>
        }
        </View>
    )
}
export default Sending;