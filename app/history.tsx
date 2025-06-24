import { Text, View, StyleSheet, Alert, ActivityIndicator, TouchableOpacity, FlatList, Modal } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useContext, useState } from "react";
import { BMIContext } from '@/utils/bmi-context';
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { MaterialIcons } from "@expo/vector-icons";
import moment from "moment";
import PrimaryButton from "@/components/Button";

export default function History() {
  const { bmiData } = useContext(BMIContext);
  const [loading, setLoading] = useState(true);
  const [history,setHistory] = useState<any[]>([]);
  const router = useRouter();

  const getUserDetails = async()=>{
    try {
      const checkRef = doc(db, "users", bmiData.email); // Reference to the user's document
      const docSnap = await getDoc(checkRef); // Fetch the document
      if(docSnap.exists()){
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

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
        getUserDetails() 
      return () => console.log("Screen unfocused"); // Cleanup function
    }, [])
  )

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
           
          <TouchableOpacity
            style={{flexDirection:"row", alignItems:"center"}}
            onPress={() => {
              router.back();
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
              paddingVertical:10
              }}
            >
              BMI History
            </Text>
          </TouchableOpacity>
            <>
            {history.length > 0 ? 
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