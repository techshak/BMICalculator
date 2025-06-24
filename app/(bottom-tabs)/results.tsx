import { Text, View, StyleSheet, Alert, ActivityIndicator, TouchableOpacity, FlatList } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { BMIContext } from '@/utils/bmi-context';
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import PrimaryButton from "@/components/Button";
import { MaterialIcons } from "@expo/vector-icons";
import moment from "moment";

export default function Results() {
  const { bmiData } = useContext(BMIContext);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData]= useState({
    email: "", 
    gender: "",
    name: "",
    physique: "",
    weightType:"",
    bmiValue:0
  })
  const[progressValues,setProgressValues] = useState({
    color:"",
    progress:0,
    pointValue:""
  })
  const [mealPlans, setMealPlans] = useState<{"snack":string,"breakfast": string, "day": number, "dinner": string, "lunch": string}[]>([]);
  const [showMealPlans, setShowMealPlans] = useState(false);
  const [currentDay, setCurrentDay] = useState(0);
  const [history,setHistory] = useState<any[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const getUserDetails = async()=>{
    try {
      const checkRef = doc(db, "users", bmiData.email); // Reference to the user's document
      const docSnap = await getDoc(checkRef); // Fetch the document
      if(docSnap.exists()){
        const user:any = docSnap.data()
        setUserData(user)
        fetchMealPlans(user.weightType)
        setBMIProgress(user.weightType)
        setHistory(docSnap.data()?.bmiHistory?.reverse() || [])
        setLoading(false)
      }else{
        setLoading(false)
      }
    }catch(e){
      setLoading(false)
      Alert.alert("Error","An error occured getting user data")
    }
  }
  
  const fetchMealPlans = async (bmiType:string) => {
    try {
      const docRef = doc(db, "bmiTypes", bmiType); // Fetch document for the BMI type
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setMealPlans(docSnap.data().mealPlan || []);
      } else {
        console.log("No meal plans found for this BMI type.");
      }
    } catch (error) {
      console.error("Error fetching meal plans:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
        getUserDetails() 
      return () => console.log("Screen unfocused"); // Cleanup function
    }, [])
  )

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
  

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding:15,
        justifyContent:"space-between",
      }}
    >
      
      {loading? 
        <ActivityIndicator size={"large"}/>
      :
        <View style={{flex:1,justifyContent:"space-between"}}>
          <StatusBar style="dark" />
          <>

            { showMealPlans &&
              <TouchableOpacity
                style={{flexDirection:"row", alignItems:"center"}}
                onPress={() => {
                  setShowMealPlans(false)
                }}
              >
                <MaterialIcons
                  name="play-arrow"
                  size={20}
                  color={"black"}
                  style={{ transform: [{ rotate: "180deg" }] }}
                />
                <Text
                  style={{
                    color:"black",
                    fontWeight:"bold",
                    fontSize:25,
                    paddingVertical:10,
                  }}
                >
                  Back
                </Text>
              </TouchableOpacity>
            }
            {history.length > 0 && !showMealPlans &&
              <TouchableOpacity
                style={{flexDirection:"row", alignItems:"center"}}
                onPress={() => {
                  setShowHistory(!showHistory)
                }}
              >
                <Text
                  style={{
                    color:"black",
                    fontWeight:"bold",
                    fontSize:25,
                    paddingTop:10,
                    paddingBottom:20
                  }}
                >
                  {showHistory? "Hide History":"View History"}
                </Text>
              </TouchableOpacity>
            }
            { !showMealPlans ?
              <>
              {mealPlans.length > 0 && !showHistory ?
                <>
                  <View
                    style={{
                      // alignItems:"center"
                      alignItems:"center",
                      flex:1
                    }}
                  >
                    <AnimatedCircularProgress
                      size={200}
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
                        marginTop:-110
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
                      <Text
                        style={{
                          color:"black",
                          fontSize:25,
                          paddingVertical:10,
                          textAlign:"center"
                        }}
                      >
                        Choose Meal Plan
                      </Text>
                      <Text
                        style={{
                          color:"black",
                          fontSize:15,
                          marginVertical:2
                        }}
                      >
                        <View
                          style={{
                            height:5,
                            width:5,
                            backgroundColor:"black",
                            borderRadius:10,
                            marginEnd:3
                          }}
                        />
                        {`  Your BMI index result is ${userData.bmiValue.toFixed(2)}`}
                      </Text>
                      <Text
                        style={{
                          color:"black",
                          fontSize:15,
                          marginVertical:2
                        }}
                      >
                        <View
                          style={{
                            height:5,
                            width:5,
                            backgroundColor:"black",
                            borderRadius:10,
                            marginEnd:3
                          }}
                        />
                        {`  Your weight falls into the ${userData.weightType} category`}
                      </Text>
                      <Text
                        style={{
                          color:"black",
                          fontSize:15,
                          marginVertical:2
                        }}
                      >
                        <View
                          style={{
                            height:5,
                            width:5,
                            backgroundColor:"black",
                            borderRadius:10,
                            marginEnd:3
                          }}
                        />
                        {"  View your meal plan below"}
                      </Text>
                    </View>
                  </View>

                  <PrimaryButton
                    title="SHOW MEAL PLAN"
                    textColor="#000"
                    onPress={()=>{setShowMealPlans(true)}}
                    extrabuttonStyles={{width:"100%",backgroundColor:progressValues.color}}
                  />
                </>
              :
              <>
                {showHistory ?
                  <FlatList
                    showsHorizontalScrollIndicator={false}
                    showsVerticalScrollIndicator={false}
                    data={history}
                    renderItem={({item,index})=>
                      <View key={index} style={{borderWidth:1,borderRadius:10, padding:7,marginBottom:15}}>
                        <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                          <Text>{item?.category}</Text>
                          <Text>{item?.bmiValue.toFixed(2)}</Text>
                        </View>
                        <View style={{flexDirection:"row",justifyContent:"space-between",marginTop:3}}>
                          <Text>{moment(item?.date).format("MM-DD-YYYY")}</Text>
                          <Text>{moment(item?.date).format("h:mm A")}</Text>
                        </View>
                      </View>
                    }
                  />
                :
                  <View
                    style={{
                      alignItems:"center",
                      flex:1,
                      justifyContent:"center"
                    }}
                  >
                    <Text
                      style={{
                        color:"black",
                        fontSize:25,
                        textAlign:"center"
                      }}
                    >
                      Calculate your BMI to see the details of your weight type and a meal plan tailored for you
                    </Text>
                  </View>
                }
              </>
              }
              </>
            :
              <View
                style={{
                  // alignItems:"center"
                  alignItems:"center",
                  flex:1
                }}
              >
                <Text
                  style={{
                    color:"black",
                    fontSize:24,
                    paddingVertical:15,
                    textAlign:"center"
                  }}
                >
                  7 Days Meal Plan
                </Text>
                <View 
                  style={{
                    backgroundColor:"#000",
                    padding:15,
                    width:"100%",
                    alignSelf:"baseline",
                    borderRadius:20
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      marginBottom: 10
                    }}
                  >
                    <View
                      style={{
                        backgroundColor:"white",
                        flex:1,
                        borderTopLeftRadius:6,
                        borderBottomLeftRadius:6,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        Breakfast
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor:"white",
                        borderTopRightRadius:6,
                        borderBottomRightRadius:6,
                        marginStart:5,
                        flex:3,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        {mealPlans[currentDay]?.breakfast}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection:"row",
                      marginBottom: 10
                    }}
                  >
                    <View
                      style={{
                        backgroundColor:"white",
                        flex:1,
                        borderTopLeftRadius:6,
                        borderBottomLeftRadius:6,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        Lunch
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor:"white",
                        borderTopRightRadius:6,
                        borderBottomRightRadius:6,
                        marginStart:5,
                        flex:3,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        {mealPlans[currentDay]?.lunch}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection:"row",
                      marginBottom: 10
                    }}
                  >
                    <View
                      style={{
                        backgroundColor:"white",
                        flex:1,
                        borderTopLeftRadius:6,
                        borderBottomLeftRadius:6,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        Snack
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor:"white",
                        borderTopRightRadius:6,
                        borderBottomRightRadius:6,
                        marginStart:5,
                        flex:3,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        {mealPlans[currentDay]?.snack}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection:"row",
                      marginBottom: 10
                    }}
                  >
                    <View
                      style={{
                        backgroundColor:"white",
                        flex:1,
                        borderTopLeftRadius:6,
                        borderBottomLeftRadius:6,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        Dinner
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor:"white",
                        borderTopRightRadius:6,
                        borderBottomRightRadius:6,
                        marginStart:5,
                        flex:3,
                        height:50,
                        alignItems:"center",
                        justifyContent:"center"
                      }}
                    >
                      <Text>
                        {mealPlans[currentDay]?.dinner}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 50
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        if (currentDay > 0) {
                          setCurrentDay(currentDay - 1);
                        }
                      }}
                      disabled={currentDay === 0}
                    >
                      <MaterialIcons
                        name="play-arrow"
                        size={50}
                        color={currentDay === 0 ? "gray" : "white"}
                        style={{ transform: [{ rotate: "180deg" }] }}
                      />
                    </TouchableOpacity>

                    <Text
                      style={{
                        color: "white",
                        fontSize: 25,
                        paddingVertical: 10,
                        textAlign: "center",
                        fontWeight: "bold",
                      }}
                    >
                      DAY {`${mealPlans[currentDay]?.day}`}
                    </Text>

                    <TouchableOpacity
                      onPress={() => {
                        if (currentDay < 6) {
                          setCurrentDay(currentDay + 1);
                        }
                      }}
                      disabled={currentDay === 6}
                    >
                      <MaterialIcons
                        name="play-arrow"
                        size={50}
                        color={currentDay === 6 ? "gray" : "white"}
                      />
                    </TouchableOpacity>
                  </View>
                  
                </View>
              </View>
            }
          </>
        </View>
      }
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 50,
    backgroundColor:"red",
    alignSelf:"baseline"
  },
  arcBackground: {
    width: 200,
    height: 100,
    backgroundColor: "#ccc",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    overflow: "hidden",
  },
  arcProgress: {
    position: "absolute",
    top: 0,
    left: 0,
    height: 100,
    backgroundColor: "black",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  progressCircle: {
    position: "absolute",
    top: 85,
    width: 20,
    height: 20,
    backgroundColor: "gray",
    borderRadius: 10,
  },
  bmiText: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  indicator: {
    alignItems: "center",
    marginTop: 5,
  },
  statusCircle: {
    width: 20,
    height: 20,
    backgroundColor: "#888",
    borderRadius: 10,
    marginBottom: 2,
  },
  statusText: {
    fontSize: 14,
  },
  mealPlanText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },
});