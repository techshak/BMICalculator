import { ActivityIndicator, FlatList, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { collection, getDocs, doc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import moment from "moment";
import { MaterialIcons } from "@expo/vector-icons";

export default function UserListScreen() {

  const router = useRouter()
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<any[]>([])
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedUser,setSelectedUser] = useState<any>()

  useEffect(()=>{
    fetchUsers()
  },[])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const usersCollection = collection(db, "users"); // Reference the "users" collection
      const usersSnapshot = await getDocs(usersCollection); // Fetch all documents
      const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })); // Map to an array
      setUsers(usersList);
      setLoading(false)
      return usersList;
    } catch (error) {
      setLoading(false)
      console.error("Error fetching users:", error);
      return [];
    }
  };  

  const getBackgroundColor = (bmiCategory: string) => {
    switch (bmiCategory) {
      case "Underweight":
        return "#8F8F8F"; 
      case "Normal":
        return "#19EC58"; 
      case "Overweight (Pre-obese)":
        return "#FFDC00"; 
      case "Obesity (Class I)":
        return "#FFAE00";
      case "Obesity (Class II)":
        return "#FF6A00";
      case "Obesity (Class III)":
        return "#FF0000";
      default:
        return "#BDC3C7"; 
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
        <View style={{flexDirection:'row',justifyContent:"space-between",width:"100%", alignItems:"center"}}>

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
                    fontSize:22,
                    marginVertical:20
                }}
            >
            User's List
            </Text>
            <View/>
        </View>
        {loading&&<ActivityIndicator size={"large"}/>}
        <FlatList
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            data={users}
            style={{width:"100%",marginBottom:50}}
            renderItem={({item,index})=>
                <Pressable 
                    onPress={()=>{
                        setSelectedUser(item)
                        setModalVisible(true)
                    }} 
                    key={index} 
                    style={{
                        borderRadius:30, 
                        padding:7,
                        marginBottom:15,
                        backgroundColor: getBackgroundColor(item?.weightType),
                        paddingHorizontal: 25
                    }}
                >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"400",
                        fontSize:20
                    }}
                >
                    {item?.name}
                </Text>
                <Text
                    style={{
                        color:"white",
                        fontWeight:"400",
                        fontSize:14
                    }}
                >
                    {item?.id}
                </Text>
                </Pressable>
            }
        />
      </View>
      <Modal style={{maxHeight:"80%"}} transparent={true} visible={isModalVisible} onRequestClose={()=>setModalVisible(false)}>
        <Pressable
            style={{
                position:"absolute",
                top:0,
                bottom:0,
                left:0,
                right:0,
                backgroundColor: "rgba(0,0,0,0.4)"
            }}
            onPress={()=>{setModalVisible(false)}}
        />
        <View 
            style={{ 
                backgroundColor: "white", 
                paddingTop: 40, 
                paddingBottom: 30, 
                paddingHorizontal:30,
                borderTopLeftRadius: 60, 
                borderTopRightRadius: 60, 
                position:"absolute",
                bottom:0,
                left:0,
                right:0,
            }}
        >
            <View style={{flexDirection:'row',alignItems:'center',justifyContent:"space-between"}}>
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:20,
                        paddingBottom: 5
                    }}
                >
                    User Details
                </Text>
                <Pressable onPress={()=>setModalVisible(false)}>
                    <MaterialIcons
                        name="chevron-right"
                        size={35}
                        color={"black"}
                        style={{ transform: [{ rotate: "90deg" }] }}
                    />
                </Pressable>
            </View>

            <View
                style={{flexDirection:"row",paddingTop:10}}
            >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:15,
                    }}
                >
                    Name:
                </Text>
                <Text
                    style={{
                        fontSize:15,
                        marginStart:5
                    }}
                >
                    {selectedUser?.name}
                </Text>
            </View>
            <View
                style={{flexDirection:"row",paddingTop:10}}
            >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:15,
                    }}
                >
                    Email:
                </Text>
                <Text
                    style={{
                        fontSize:15,
                        marginStart:5
                    }}
                >
                    {selectedUser?.id}
                </Text>
            </View>
            <View
                style={{flexDirection:"row",paddingTop:10}}
            >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:15,
                    }}
                >
                    Gender:
                </Text>
                <Text
                    style={{
                        fontSize:15,
                        marginStart:5
                    }}
                >
                    {selectedUser?.gender}
                </Text>
            </View>
            <View
                style={{flexDirection:"row",paddingTop:10}}
            >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:15,
                    }}
                >
                    Physique:
                </Text>
                <Text
                    style={{
                        fontSize:15,
                        marginStart:5
                    }}
                >
                    {selectedUser?.physique}
                </Text>
            </View>
            <View
                style={{flexDirection:"row",paddingTop:10}}
            >
                <Text
                    style={{
                        color:"black",
                        fontWeight:"700",
                        fontSize:15,
                    }}
                >
                    WeightType :
                </Text>
                <Text
                    style={{
                        fontSize:15,
                        marginStart:5
                    }}
                >
                    {selectedUser?.weightType || "Not Calculated Yet"}
                </Text>
            </View>
            {selectedUser?.bmiHistory &&
                <>
                    <View
                        style={{
                            width:"100%",
                            backgroundColor:"black",
                            height:1,
                            marginTop:20
                        }}
                    />
                    <Text
                        style={{
                            color:"black",
                            fontWeight:"700",
                            fontSize:20,
                            paddingTop:15
                        }}
                    >
                        Weight History
                    </Text>
                    <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
                        {selectedUser?.bmiHistory.map((item: any, index: number) => (
                            <View
                                style={{ flexDirection: "row", paddingTop: 10 }}
                                key={index}
                            >
                                <Text
                                    style={{
                                        color: "black",
                                        fontWeight: "600",
                                        fontSize: 15,
                                    }}
                                >
                                    {moment(item?.date).format("MM-DD-YYYY")}:
                                </Text>
                                <Text
                                    style={{
                                        fontSize: 15,
                                        marginStart: 5
                                    }}
                                >
                                    {item?.category} ({item?.bmiValue.toFixed(2)})
                                </Text>
                            </View>
                        ))}
                    </ScrollView>
                </>
            }
        </View>
      </Modal>

    </SafeAreaView>
  );
}
