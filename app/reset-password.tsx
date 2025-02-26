import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useState } from "react";
import { useRouter } from "expo-router";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";


export default function ResetPassword() {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const updateUserPassword = async () => {
    if (!email) {
      console.error("Email is required!");
      return;
    }
    setLoading(true)
  
    try {
      const docRef = doc(db, "users", email); // Reference to the user document
      const docSnap = await getDoc(docRef); // Fetch the document

      if (docSnap.exists()) {
        const randomSixDigitNumber = Math.floor(100000 + Math.random() * 900000);
        await updateDoc(docRef, {
          password: randomSixDigitNumber, // Adding the new field
        });
        Alert.alert("Success",`Your password reset was successfull, your new password is ${randomSixDigitNumber}`);
        setLoading(false)
        return;
      }
      Alert.alert("Error","Error updating password.");
      setLoading(false)
    } catch (error) {
      console.error("Error updating user: ", error);
      Alert.alert("Error","Failed to Complete Password reset, please try again");
    }
  };

  const handleSubmit = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation regex
    if (!email) {
        Alert.alert("Warning", "Please provide an email address");
      } else if (!emailRegex.test(email)) {
        Alert.alert("Warning", "Please provide a valid email address");
      }else {
        updateUserPassword()
    }
  };


  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent:"space-between",
        padding:15
      }}

    >
      <StatusBar style="dark" />
      <View 
        style={{
          width:"100%",
          alignItems:"center"
        }}
      >
        <Text
          style={{
            color:"black",
            fontWeight:"600",
            fontSize:35,
            marginVertical:20
          }}
        >
          Reset Password
        </Text>
        <Text
          style={{
            color:"#666666",
            fontSize:12,
            marginVertical: 10
          }}
        >
          Your Password will be reset to a temporary one 
        </Text>
        <CustomTextInput
          title="Enter email"
          placeHolder="Enter email"
          value={email}
          extraContainerStyles={{marginVertical:10}}
          onChangeText={(text:string)=>setEmail(text)}
        />
      </View>

      <PrimaryButton
        title="RESET"
        onPress={()=>{handleSubmit()}}
        isLoading={loading}
        extrabuttonStyles={{width:"100%"}}
      />
    </SafeAreaView>
  );
}
