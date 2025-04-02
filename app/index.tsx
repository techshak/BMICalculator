import { Text, View, Image } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter()

  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: "center",
        backgroundColor:"black",
        justifyContent:"space-between",
        padding:15
      }}

    >
      <StatusBar style="light" />
      <Text
        style={{
          color:"white",
          fontWeight:"bold",
          fontSize:25
        }}
      >
        BMI CALCULATOR APP
      </Text>
      <Image
        source={require('../assets/BMI.gif')}
        style={{flex:1}}
      />

      <View style={{width:"100%"}}>
        {/* <Text
          style={{
            color:"white",
            fontWeight:"500",
            fontSize:20,
            marginVertical: 20
          }}
        >
          Click continue to get started
        </Text> */}
        <PrimaryButton
          title="CONTINUE AS ADMIN"
          textColor="black"
          onPress={()=>{router.navigate("/admin-sign-in")}}
          extrabuttonStyles={{
            width:"100%",
            backgroundColor:"white",
            marginBottom:10,
          }}
        />
        <PrimaryButton
          title="CONTINUE AS USER"
          textColor="black"
          onPress={()=>{router.navigate("/sign-up")}}
          extrabuttonStyles={{
            backgroundColor:"white"
          }}
        />
      </View>
    </SafeAreaView>
  );
}
