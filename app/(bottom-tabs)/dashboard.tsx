import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { BMIContext } from '@/utils/bmi-context'

export default function Dashboard() {
  const { email } = useLocalSearchParams();
  const { updateBMI } = useContext(BMIContext);
  const [loading, setLoading] = useState(true);
  const[weight, setWeight] = useState({
    weight:100,
    type:"Kg"
  });
  const[height, setHeight] = useState({
    value:130,
    type:"cm"
  });
  const weightTypes = [{key:"Kg",value:"Kg"}];
  const heightypes =[{key:"cm",value:"cm"}];
  const [age, setAge]= useState(20);
  const heights = Array.from({ length: 300 - 130 + 1 }, (_, i) => 130 + i);
  const [userData, setUserData]= useState({
    "email": "", 
    "gender": "",
    "name": "",
    "physique": ""
  })

  const calculateBMI = () => {
    let weightNum = weight.weight;
    let heightNum = height.value;

    if (!weightNum || !heightNum) {
      alert("Please enter valid numbers for weight and height.");
      return;
    }

    // Convert weight to kg if needed
    if (weight.type === "Lb") {
      weightNum = weightNum * 0.453592; // Convert pounds to kg
    }

    // Convert height to meters if needed
    if (height.type === "Ft") {
      heightNum = heightNum * 0.3048; // Convert feet to meters
    } else if (height.type === "In") {
      heightNum = heightNum * 0.0254; // Convert inches to meters
    }else{
      heightNum = heightNum / 100; // Convert cm to meters
    }

    // BMI formula (kg/m²)
    const bmiValue = weightNum / (heightNum * heightNum);
    getBMICategory(bmiValue);
  };

  const updateCategory = async (category:string, bmiValue:number) => {
    if (!email) {
      console.error("Email is required!");
      return;
    }
    setLoading(true)
  
    try {
      //@ts-ignore
      const docRef = doc(db, "users", email); // Reference to the user document

      const newBMIEntry = {
        bmiValue,
        category,
        date: new Date().toISOString(),
      };
  
      await updateDoc(docRef, {
        bmiValue,
        weightType: category, // Adding the new field
        bmiHistory: arrayUnion(newBMIEntry), // Append to existing history
      });
      setLoading(false)
      let resultText = `Your BMI is ${bmiValue.toFixed(2)} and You are ${category}, use the results tab to view meal plan`
      if(bmiValue > 34.9){
        resultText = `Your BMI is ${bmiValue.toFixed(2)} and You are ${category}, use the results tab to view meal plan\nVist you doctor for more specific steps and consultation.`
      }
      Alert.alert("Result",`${resultText}`);
    } catch (error) {
      setLoading(false)
      console.error("Error updating user: ", error);
      Alert.alert("Error","Failed to Complete Calculation, please try again");
    }
  };

  const getUserDetails = async()=>{
    try {
      const checkRef = doc(db, "users", email.toString().toLowerCase()); // Reference to the user's document
      const docSnap = await getDoc(checkRef); // Fetch the document
      if(docSnap.exists()){
        const user:any = docSnap.data()
        setUserData(user)
        updateBMI({
          ...user,
          email: email.toString().toLowerCase()
        })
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

  useEffect(()=>{
    getUserDetails()
  },[])

  const getBMICategory = (bmiValue: number) => {
    if (bmiValue < 18.5) {
      updateCategory("Underweight", bmiValue);
    } else if (bmiValue < 24.9) {
      updateCategory("Normal", bmiValue);
    } else if (bmiValue < 29.9) {
      updateCategory("Overweight (Pre-obese)", bmiValue);
    } else if (bmiValue < 34.9) {
      updateCategory("Obesity (Class I)", bmiValue);
    } else if (bmiValue < 39.9) {
      updateCategory("Obesity (Class II)", bmiValue);
    } else {
      updateCategory("Obesity (Class III)", bmiValue);
    }
  }  

  return (
    <SafeAreaView
      style={{
        padding:15,
        flex:1
      }}
    >
      <View>
        <StatusBar style="dark" />
        <Text
          style={{
            color:"black",
            fontWeight:"bold",
            fontSize:25,
            paddingVertical:10
          }}
        >
          Calculate BMI
        </Text>
        {/* Height */}
        <View
          style={{
            borderRadius:10,
            borderWidth:1.5,
            borderColor:"black",
            padding:5,
            marginBottom:10,
            height:115,
          }}
        >
          <Text
            style={{
              color:"black",
              fontSize:15
            }}
          >
            Height
          </Text>
          <ScrollView
            style={{
              // flexDirection:"row"
              // alignItems:"flex-end"
            }}
            contentContainerStyle={{
              alignSelf:"center"
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {heights.map((item)=>
              <Pressable 
                key={item}
                style={{
                  alignItems:"center", 
                  paddingHorizontal:3,
                  justifyContent:"flex-end",
                }}
                onPress={()=>setHeight({
                  ...height,
                  value:item
                })}
              >
                <Text
                  style={{
                    color:"black",
                    fontSize:15,
                    paddingBottom:7
                  }}
                > 
                  {item}
                </Text>
                <View
                  style={{
                    height:height.value === item ?30:20,
                    width:2,
                    borderRadius:2,
                    backgroundColor:height.value === item?"black":"#888888"
                  }}
                />
              </Pressable>
            )}

          </ScrollView>
          <View style={{alignItems:'center',flexDirection:"row",alignSelf:"flex-end",justifyContent:"flex-end"}}>
            {heightypes.map((item)=>
              <Pressable
                key={item.key}
                onPress={()=>setHeight({
                  ...height,
                  type:item.value
                })}
                style={{
                  borderRadius:3,
                  borderWidth:1,
                  borderColor:height.type === item.value? "black":"#888888",
                  marginHorizontal:3
                }}
              >
                <Text
                  style={{
                    color:height.type === item.value? "black":"#888888",
                    fontWeight:height.type === item.value? "bold": "500",
                    fontSize:10,
                    padding:2,
                  }}
                >
                  {item.value}
                </Text>
              </Pressable>
            )}
            
          </View>
        </View>

        {/* Weight */}
        <View
          style={{
            borderRadius:10,
            borderWidth:1.5,
            borderColor:"black",
            padding:5,
            marginBottom:10,
            flexDirection:"row",
            justifyContent:"space-between",
            height:80,
          }}
        >
          <Text
            style={{
              color:"black",
              fontSize:15,
              flex:1
            }}
          >
            Weight
          </Text>
          <View
            style={{
              flexDirection:"row",
              alignItems:"center",
              flex:1,
              justifyContent:"center",
            }}
          >
            <Pressable
              style={{
                backgroundColor:"black",
                height:25,
                width:25,
                borderRadius:25,
                alignItems:"center",
                justifyContent:"center"
              }}
              onPress={()=>setWeight({
                ...weight,
                weight:Number(weight.weight)+1
              })}
            >
              <MaterialIcons name="add" size={15} color="white" />
            </Pressable>
            <TextInput
              value={`${weight.weight}`}
              keyboardType="numeric"
              onChangeText={(text)=>setWeight({
                ...weight,
                weight:Number(text)
              })}
              style={{
                color:"black",
                fontWeight:"bold",
                fontSize:25,
                paddingHorizontal:7,
              }}
            />
            <Pressable
              style={{
                backgroundColor:"black",
                height:25,
                width:25,
                borderRadius:25,
                alignItems:"center",
                justifyContent:"center"
              }}
              onPress={()=>setWeight({
                ...weight,
                weight:Number(weight.weight)-1
              })}
            >
              <MaterialIcons name="remove" size={15} color="white" />
            </Pressable>
          </View>
          <View style={{alignItems:'center',flexDirection:"row",alignSelf:"flex-end",flex:1,justifyContent:"flex-end"}}>
            {weightTypes.map((item)=>
              <Pressable
                key={item.key}
                onPress={()=>setWeight({
                  ...weight,
                  type:item.value
                })}
                style={{
                  borderRadius:3,
                  borderWidth:1,
                  borderColor:weight.type === item.value? "black":"#888888",
                  marginHorizontal:3
                }}
              >
                <Text
                  style={{
                    color:weight.type === item.value? "black":"#888888",
                    fontWeight:weight.type === item.value? "bold": "500",
                    fontSize:10,
                    padding:2,
                  }}
                >
                  {item.value}
                </Text>
              </Pressable>
            )}
            
          </View>
        </View>
        {/* Age */}
        <View
          style={{
            borderRadius:10,
            borderWidth:1.5,
            borderColor:"black",
            padding:5,
            marginBottom:10,
            flexDirection:"row",
            justifyContent:"space-between",
            height:80,
          }}
        >
          <Text
            style={{
              color:"black",
              fontSize:15,
              flex:1
            }}
          >
            Age
          </Text>
          <View
            style={{
              flexDirection:"row",
              alignItems:"center",
              flex:1,
              justifyContent:"center",
            }}
          >
            <Pressable
              style={{
                backgroundColor:"black",
                height:25,
                width:25,
                borderRadius:25,
                alignItems:"center",
                justifyContent:"center"
              }}
              onPress={()=>setAge(age+1)}
            >
              <MaterialIcons name="add" size={15} color="white" />
            </Pressable>
            <TextInput
              value={`${age}`}
              keyboardType="numeric"
              onChangeText={(text)=>setAge(Number(text))}
              style={{
                color:"black",
                fontWeight:"bold",
                fontSize:25,
                paddingHorizontal:7,
              }}
            />
            <Pressable
              style={{
                backgroundColor:"black",
                height:25,
                width:25,
                borderRadius:25,
                alignItems:"center",
                justifyContent:"center"
              }}
              onPress={()=>setAge(age-1)}
            >
              <MaterialIcons name="remove" size={15} color="white" />
            </Pressable>
          </View>
          <View style={{flex:1}}/>
        </View>
        {/* Gender */}
        <View
          style={{
            borderRadius:10,
            borderWidth:1.5,
            borderColor:"black",
            padding:5,
            marginBottom:10,
            flexDirection:"row",
            justifyContent:"space-between",
            height:80,
          }}
        >
          <Text
            style={{
              color:"black",
              fontSize:15,
              flex:1
            }}
          >
            Gender
          </Text>
          <View
            style={{
              flexDirection:"row",
              alignItems:"center",
              justifyContent:"center",
              flex:1,
            }}
          >
            <Text
              style={{
                color:"black",
                fontWeight:"bold",
                fontSize:25,
                alignSelf:"center"
              }}
            >
              {userData.gender || "Loading..."}
            </Text>
          </View>
          <View style={{flex:1}}/>
        </View>
      </View>
      <PrimaryButton
        title="CALCULATE"
        onPress={()=>{
          calculateBMI()
        }}
        isLoading={loading}
        extrabuttonStyles={{width:"100%", marginTop:"20%"}}
      />
      
    </SafeAreaView>
  );
}
