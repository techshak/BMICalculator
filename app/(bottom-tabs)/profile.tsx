import { Alert, Pressable, ScrollView, Text, TextInput, View, Image, ActivityIndicator, Dimensions, Linking, Modal } from "react-native";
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
    const [showModal, setShowModal] = useState(false);
    const screenWidth = Dimensions.get('window').width;
    const [allTips, setAllTips] = useState<{title:string,advice:string}[]>([])
    const [currentTip, setCurrentTip]= useState({title:"Know Your BMI",advice:"Calculate your BMI to understand which weight category you fall into (underweight, healthy weight, overweight, or obese). Many online calculators are available."})

    const setBMIProgress = (bmiCategory: string) => {
      switch (bmiCategory) {
        case "Underweight":
          return setProgressValues({ progress: 20, color: "#8F8F8F", pointValue: "below 18.5 points" }); // Gray
        case "Normal":
          return setProgressValues({ progress: 40, color: "#19EC58", pointValue: "18.5 to 24.9 points" }); // Green
        case "Overweight (Pre-obese)":
          return setProgressValues({ progress: 60, color: "#FFDC00", pointValue: "25 to 29.9 points" }); // Yellow
        case "Obesity (Class I)":
          return setProgressValues({ progress: 70, color: "#FFAE00", pointValue: "30 to 34.9 points" }); // Orange
        case "Obesity (Class II)":
          return setProgressValues({ progress: 85, color: "#FF6A00", pointValue: "35 to 39.9 points" }); // Red-Orange
        case "Obesity (Class III)":
          return setProgressValues({ progress: 100, color: "#FF0000", pointValue: "40 points and above" }); // Deep Red
        default:
          return setProgressValues({ progress: 0, color: "#bdc3c7", pointValue: "" }); // Fallback Gray
      }
    };
    
  
    useFocusEffect(
      useCallback(() => {
        setLoading(true);
          getUserDetails() 
          getHealthTips()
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

    const getHealthTips = async()=>{
      try {
        const checkRef = doc(db, "healthTips", "tips"); // Reference to the user's document
        const docSnap = await getDoc(checkRef); // Fetch the document
        if(docSnap.exists()){
          const data = docSnap.data()
          setAllTips(data.tips)
        }
      }catch(e){
        Alert.alert("Error","An error occured getting user data")
      }
    }

    const downloadMealPlan = async(weightType:string)=>{
      switch (weightType) {
        case "Underweight":
          return Linking.openURL("https://docs.google.com/document/d/1S4m5efPBP0qDuW-_zSBHXJTCz4X032uRXWfofZt5DA4/export?format=pdf")
        case "Normal":
          return Linking.openURL("https://docs.google.com/document/d/1jWfhikYLBo91tyeW0qtbgyM4OJy0wIndJX0REdl8Gi0/export?format=pdf")
        case "Overweight (Pre-obese)":
          return Linking.openURL("https://docs.google.com/document/d/136OjQHb0W6PGp5YI5Du5kwV_FcsjZKqUhhUaIM5Ujwo/export?format=pdf")
        case "Obesity (Class I)":
          return Linking.openURL("https://docs.google.com/document/d/1hR0b1L7jj14EC-3umtIx73Ys7KHU-J89ff52tMrDVi8/export?format=pdf")
        case "Obesity (Class II)":
          return Linking.openURL("https://docs.google.com/document/d/1hR0b1L7jj14EC-3umtIx73Ys7KHU-J89ff52tMrDVi8/export?format=pdf")
        case "Obesity (Class III)":
          return Linking.openURL("https://docs.google.com/document/d/1hR0b1L7jj14EC-3umtIx73Ys7KHU-J89ff52tMrDVi8/export?format=pdf")
        default:
          return Linking.openURL("https://docs.google.com/document/d/1jWfhikYLBo91tyeW0qtbgyM4OJy0wIndJX0REdl8Gi0/export?format=pdf")
      }
    }

    const profileList=[
      {
        icon:"favorite",
        title: "Health Tip",
        hasArrow: false,
        pressAction:()=>{
          if (allTips.length > 0) {
            const randomIndex = Math.floor(Math.random() * allTips.length);
            const randomObject = allTips[randomIndex];
            setCurrentTip(randomObject);
          }
          setShowModal(true)
        }
      },
      {
        icon:"edit",
        title: "Edit Personal Information",
        hasArrow: true,
        pressAction:()=>{
          router.navigate({
            pathname:"/edit-profile",
            params: {email: userData.email}
          })
        }
      },
      {
        icon:"auto-graph",
        title: "Physical Stats",
        hasArrow: true,
        pressAction:()=>{
          router.navigate({
            pathname:"/history",
            params: {email: userData.email}
          })
        }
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
        icon:"logout",
        title: "Log Out",
        hasArrow: false,
        pressAction:()=>{
          router.replace({
            pathname:"/sign-in",
            params: {email: userData.email}
          })
        }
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
      <Modal
        visible={showModal}
        transparent={true}
      >
        <Pressable
          style={{
            alignItems:"center",
            justifyContent:"center",
            flex:1,
            padding:15,
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }}
          onPress={()=>setShowModal(false)}
        >

          <View
            style={{
              backgroundColor:"white",
              borderRadius: 10,
              width:"100%",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 }, 
              shadowOpacity: 0.2, 
              shadowRadius: 4, 
              elevation: 5, 
              overflow:"hidden",
              height: 250,
            }}
          >
            <View 
              style={{
                width:"100%",
                backgroundColor:"black",
                padding:15,
                alignItems:"center"
              }}
            >
              <Text
                style={{
                  color:"white",
                  fontWeight:"bold",
                  fontSize:18,
                  textAlign:"center"
                }}
              >
                {currentTip.title}
              </Text>
            </View>
            
            <Text
              style={{
                color:"#666666",
                fontSize:18,
                textAlign:"center",
                padding:15,
              }}
            >
               {currentTip.advice}
            </Text>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
