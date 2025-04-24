import { Alert, Pressable, ScrollView, Text, TextInput, View, Image, ActivityIndicator, Dimensions, Linking } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { BMIContext } from '@/utils/bmi-context';
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { MaterialIcons } from "@expo/vector-icons";

export default function Profile() {
    const router = useRouter()
    const { bmiData } = useContext(BMIContext);
    const [loading, setLoading] = useState(true);
    const [userData, setUserData]= useState({
      email: "", 
      gender: "",
      name: "",
      physique: "",
      weightType:""
    })
    const[progressValues,setProgressValues] = useState({
      color:"",
      progress:0,
      pointValue:""
    });
    const screenWidth = Dimensions.get('window').width; // Get screen w

    const setBMIProgress = (bmiCategory:string) => {
      switch (bmiCategory) {
        case "Underweight":
          return setProgressValues({ progress: 20, color: "#8F8F8F", pointValue:"below 18 points"}); // Gray
        case "Normal":
          return setProgressValues({ progress: 40, color: "#19EC58", pointValue:"above 18 points but below 24" }); // Green
        case "Overweight":
          return setProgressValues({ progress: 60, color: "#FFAE00", pointValue:"above 25 points but below 29" }); // Yellow
        case "Obese":
          return setProgressValues({ progress: 80, color: "#FF0000", pointValue:"above 30 points" }); // Red
        default:
          return setProgressValues({ progress: 1, color: "#bdc3c7", pointValue:""}); // Gray (Invalid category)
      }
    };
  
    useFocusEffect(
      useCallback(() => {
        setLoading(true);
          getUserDetails() 
        return () => {}
      }, [])
    )

    const getUserDetails = async()=>{
      try {
        const checkRef = doc(db, "users", bmiData.email); // Reference to the user's document
        const docSnap = await getDoc(checkRef); // Fetch the document
        if(docSnap.exists()){
          const user:any = docSnap.data()
          setUserData(user)
          setBMIProgress(user.weightType)
          setLoading(false)
        }else{
          setLoading(false)
          Alert.alert("Error","An error occured getting user data")
        }
      }catch(e){
        setLoading(false)
        Alert.alert("Error","An error occured getting user data")
      }
    }

    const downloadMealPlan = async(weightType:string)=>{
      switch (weightType) {
        case "Underweight":
          return Linking.openURL("https://docs.google.com/document/d/1S4m5efPBP0qDuW-_zSBHXJTCz4X032uRXWfofZt5DA4/export?format=pdf")
        case "Normal":
          return Linking.openURL("https://docs.google.com/document/d/1jWfhikYLBo91tyeW0qtbgyM4OJy0wIndJX0REdl8Gi0/export?format=pdf")
        case "Overweight":
          return Linking.openURL("https://docs.google.com/document/d/136OjQHb0W6PGp5YI5Du5kwV_FcsjZKqUhhUaIM5Ujwo/export?format=pdf")
        case "Obese":
          return Linking.openURL("https://docs.google.com/document/d/1hR0b1L7jj14EC-3umtIx73Ys7KHU-J89ff52tMrDVi8/export?format=pdf")
        default:
          return Linking.openURL("https://docs.google.com/document/d/1jWfhikYLBo91tyeW0qtbgyM4OJy0wIndJX0REdl8Gi0/export?format=pdf")
      }
    }

    const profileList=[
      {
        icon:"edit",
        title: "Edit Personal Information",
        hasArrow: false,
        pressAction:null
      },
      {
        icon:"auto-graph",
        title: "Physical Stats",
        hasArrow: true,
        pressAction:null
      },
      {
        icon:"refresh",
        title: "Recalculate BMI",
        hasArrow: true,
        pressAction:()=>{
          router.replace({
            pathname:"/(bottom-tabs)/dashboard",
            params: {email: userData.email}
          })
        }
      },
      {
        icon:"notifications",
        title: "Notification Preferences",
        hasArrow: true,
        pressAction:null
      },
      {
        icon:"verified-user",
        title: "Verify Your Identity",
        hasArrow: true,
        pressAction:null
      },
    ]
  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding:15,
        justifyContent:"space-between"
      }}
    >
      <View style={{flex:1}}>
        <StatusBar style="dark" />
        <Text
          style={{
            color:"black",
            fontWeight:"bold",
            fontSize:25,
            paddingVertical:10
          }}
        >
          Profile
        </Text>
        <View
          style={{
            // alignItems:"center"
            alignItems:"center",
            flex:1
          }}
        >
          <Image 
            source={require('../../assets/images/profile-pic.png')}
             style={{ width: 100, height: 100 }} 
          />
          <Text
            style={{
              color:"black",
              fontWeight:"800",
              fontSize:20,
              paddingTop:10,
              paddingBottom:25
            }}
          >
            {bmiData?.name || userData.name}
          </Text>

          <ScrollView showsVerticalScrollIndicator={false} style={{width:"100%"}}>
            { loading?
              <ActivityIndicator size={"large"} />
            :
              (userData?.weightType?.length>1 &&
                <>
                  <AnimatedCircularProgress
                    size={screenWidth-50}
                    width={10}
                    fill={progressValues.progress}
                    tintColor={progressValues.color}
                    lineCap="round"
                    arcSweepAngle={180}
                    rotation={270}
                    backgroundColor="#000" 
                  />
                  <View
                    style={{
                      marginTop:-screenWidth/2
                    }}
                  >
                    <Text
                      style={{
                        color:"black",
                        fontWeight:"bold",
                        fontSize:25,
                        textAlign:"center"
                      }}
                    >
                      {userData.weightType}
                    </Text>
                    <View
                      style={{
                        height:34,
                        width:34,
                        borderRadius:10,
                        backgroundColor: progressValues.color,
                        alignSelf:"center",
                        marginTop:5
                      }}
                    />
                    <Text
                      style={{
                        color:"black",
                        fontSize:10,
                        textAlign:"center"
                      }}
                    >
                      BMI Index
                    </Text>

                  </View>
                  <PrimaryButton
                    title="DOWNLOAD MEAL PLAN"
                    textColor="#000"
                    onPress={()=>{downloadMealPlan(userData?.weightType)}}
                    extrabuttonStyles={{
                      width:"100%",
                      backgroundColor:progressValues.color,
                      marginTop:50
                    }}
                  />
                </>
              )
            }
            <View style={{width:"100%"}}>
              <Text
                style={{
                  fontWeight:"500",
                  fontSize:15,
                  color: "#817C7C",
                  marginEnd:5,
                  paddingTop:20
                }}
              >
                Personal Information
              </Text>
            </View>
            <View style={{width:"100%",marginVertical:20,borderRadius:20,overflow:'hidden',backgroundColor:"#F8F8F8",padding:7}}>
              {profileList.map((item,index)=>(
                <Pressable
                  onPress={()=>{
                    if(item.pressAction){
                      item.pressAction()
                    }
                  }}
                  key={index}
                  style={{
                    flexDirection:"row",
                    justifyContent:"space-between",
                    alignItems:"center",
                    padding:7,
                    marginVertical:7,
                    borderBottomWidth:index == profileList.length -1? 0:1,
                    borderBottomColor:"#C8C8C8"
                  }}
                >
                  <View style={{flexDirection:'row',alignItems:"center",}}>
                    <MaterialIcons name={item.icon} size={20} color={"black"}/>
                    <Text
                      style={{
                        fontWeight:"500",
                        fontSize:15,
                        color: "#000",
                        marginStart:10
                      }}
                    >
                      {item.title}
                    </Text>
                  </View>
                  {item.hasArrow&&
                    <View
                      style={{
                        alignItems:"center",
                        justifyContent:"center",
                        height:15,
                        width:15,
                        backgroundColor:"#000",
                        borderRadius:10
                      }}
                    >
                      <MaterialIcons name="chevron-right" color={"white"}/>
                    </View>
                  }
                  
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}
