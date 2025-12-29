import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
const logindata = {};
const LoginSignupScreen = () => {
    const navigation = useNavigation();
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [signupdata,setSignupdata] = useState({Username:"",Password:""});

  const toggleForm = () => {
    setIsSignup(!isSignup);
  };

  const Logincheck = () => {
    console.log(signupdata.Password + " " + signupdata.Username);
    if (signupdata.Username === "Chandu" && signupdata.Password === "1")
      navigation.navigate("drawer")
    else
      alert("Invalid", "Invalid username or password");
  };

  return (
    <ImageBackground resizeMode='cover' source={require('.././assets/Assets/Assets/Login_Screen/image.png')} style={styles.background}>
      <View style={styles.container}>
        <View style={styles.formsContainer}>
          {isSignup ? (
            <View style={styles.formControl}>
              <Text style={styles.title} >Signup</Text>
              <TextInput style={styles.input} placeholder="Username" required />
              <TextInput style={styles.input} placeholder="Email" required keyboardType="email-address"  />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  required 
                />
            
                <TextInput
                  style={styles.input}
                  placeholder="Confirm Password"
                  secureTextEntry={!showConfirmPassword}
                  required
                />
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Signup</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.formControl}>
              <Text style={styles.title}>Signin</Text>
              <TextInput style={styles.input} placeholder="Username" required onChangeText={(value) => setSignupdata({ ...signupdata, Username: value })}/>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  required     onChangeText={(value) => setSignupdata({ ...signupdata, Password: value })}
                />
              <TouchableOpacity style={styles.button} onPress={Logincheck}>
                <Text style={styles.buttonText}>Signin</Text>
              </TouchableOpacity>
              {/* <TouchableOpacity>
                <Text style={styles.forgotPassword}>Forgot Password?</Text>
              </TouchableOpacity> */}
            </View>
          )}
        </View>
        <View style={styles.bottomMesaage}>
          <TouchableOpacity onPress={toggleForm} style={styles.introControl}>
            <Text style={styles.bottomText}>
              {isSignup ? 'Already have an account? Signin.' : 'No account yet? Signup.'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#222325',
    width: 320,
    borderRadius: 30,
    padding: 20,
  },
  formsContainer: {
    marginBottom: 20,
  },
  formControl: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
  },
  input: {
    width: 250,
    padding: 15,
    backgroundColor: '#efefef',
    borderRadius: 5,
    marginBottom: 10,
  },
//   passwordContainer: {
//     position: 'relative',
//     width: '100%',
//   },

  button: {
    backgroundColor: 'rgb(234, 69, 8)',
    padding: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
  },
  forgotPassword: {
    color: '#fff',
    marginTop: 10,
  },
  bottomMesaage: {
    alignItems: 'center',
  },
  introControl: {
    backgroundColor: 'rgb(238, 143, 70)',
    padding: 15,
    borderRadius: 50,
  },
  bottomText: {
    color: '#fff',
  },
});

export default LoginSignupScreen;