import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function VerifyOTPScreen() {

  const router = useRouter();
  const [otp, setotp] = useState("");
  const { email } = useLocalSearchParams();

  const handleSubmit = () => {
    if (!otp) {
      Alert.alert("Warning", "Please provide an otp");
    } else if (otp.length<6) {
      Alert.alert("Warning", "Please provide a valid otp");
    }else {

      router.navigate({
        pathname:"/create-password",
        params: {email: email}
      })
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
        onPress={()=>{handleSubmit()}}
        extrabuttonStyles={{width:"100%"}}
      />
    </SafeAreaView>
  );
}
