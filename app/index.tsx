import { Text, View, Image, ScrollView } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Index() {
  const router = useRouter()
  const [showLogin, setShowLogin] = useState(false)

  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: "center",
        backgroundColor: showLogin?"black":"white",
        justifyContent:"space-between",
        padding:15
      }}

    >
      <StatusBar style={showLogin?"light":"dark"} />
      { showLogin ?
        <>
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
        </>
      : 
        <ScrollView 
          style={{
            paddingVertical:30
          }} 
          contentContainerStyle={{
            alignItems:"center", 
          }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        >
          <Image
            source={require('../assets/schoolLogo.png')}
            style={{height:200}}
          />
          <Text
            style={{
              color:"black",
              fontWeight:"bold",
              fontSize:15,
              textAlign:"center",
              marginTop:30
            }}
          >
            DEVELOPMENT OF A MOBILE BASED BODY MASS INDEX (BMI) CALCULATOR WITH HEALTH RISK ANALYSIS.
          </Text>
          <Text
            style={{
              color:"black",
              fontWeight:"bold",
              fontSize:15,
              textAlign:"center",
              marginTop:20
            }}
          >
            {`BY:\nISSA YUSUF ABIODUN\nFUO/21/0318`}
          </Text>
          <Text
            style={{
              color:"black",
              fontWeight:"bold",
              fontSize:15,
              textAlign:"center",
              marginTop:20
            }}
          >
            DEPARTMENT OF MATHEMATICAL AND COMPUTER SCIENCES, COLLEGE OF NATURAL AND APPLIED SCIENCES, FOUNTAIN UNIVERSITY, OSOGBO
          </Text>
          <Text
            style={{
              color:"black",
              fontWeight:"bold",
              fontSize:15,
              textAlign:"center",
              marginTop:20
            }}
          >
            {`SUPERVISED BY:\nMR. AKINLOLU A.O \n\nCO-SUPERVISED BY:\nPROF. OGUNBODE S.M`}       
          </Text>
          <PrimaryButton
            title="CONTINUE"
            onPress={()=>{setShowLogin(true)}}
            extrabuttonStyles={{
              width:"100%",
              marginTop:20
            }}
          />
        </ScrollView>
      }
    </SafeAreaView>
  );
}
