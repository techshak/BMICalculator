import { Alert, Keyboard, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useEffect, useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";

export default function VerifyOTPScreen() {

  const router = useRouter();
  const [otp, setotp] = useState("");
  const [isLoading, setLoading] = useState(false)
  const { email } = useLocalSearchParams();
  useEffect(()=>{
    if(otp.length === 6){
      Keyboard.dismiss()
    }
  },[otp])

  const handleSubmit = async()=> {
    if (!otp) {
      Alert.alert("Warning", "Please provide an otp");
    } else if (otp.length<6) {
      Alert.alert("Warning", "Please provide a valid otp");
    }else {
      setLoading(true)
      const docRef = doc(db, "users", email.toString().toLocaleLowerCase()); // Reference to the user document
      const docSnap = await getDoc(docRef); // Fetch the document

      if (docSnap.exists()) {
        setLoading(false)
        const user = docSnap.data()
        if(user.accountCode === Number(otp)){
          router.navigate({
            pathname:"/create-password",
            params: {email: email}
          })
        }else{
          Alert.alert("Error", "Please provide the otp sent to your registered email address");
        }
        return;
      }

      setLoading(false)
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
          Verify Email
        </Text>
        <Text
          style={{
            color:"#666666",
            fontSize:12,
            marginVertical: 10
          }}
        >
          A one-time-password was sent to your email
        </Text>
        <CustomTextInput
          title="Enter OTP"
          placeHolder="validate email (Via OTP)"
          value={otp}
          extraContainerStyles={{marginVertical:10}}
          onChangeText={(text:string)=>setotp(text)}
          keyboardType={"numeric"}
          maxLength={6}
        />
        <View
          style={{
            flexDirection:'row',
            alignItems:"center",
            marginVertical: 10,
          }}
        >
          <Text
            style={{
              color:"#666666",
              fontSize:12,
              marginEnd:5
            }}
          >
            Didn’t receive code:
          </Text>
          <Text
            style={{
              color:"#4871CA",
              fontSize:18,
              textAlign:"center",
              fontWeight:"600"
            }}
          >
            Resend OTP
          </Text>
        </View>
      </View>

      <PrimaryButton
        title="VERIFY"
        isLoading={isLoading}
        onPress={()=>{handleSubmit()}}
        extrabuttonStyles={{width:"100%"}}
      />
    </SafeAreaView>
  );
}
