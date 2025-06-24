import { Alert, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useCallback, useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { useFocusEffect } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";

export default function EditUserScreen() {

  const router = useRouter();
  const { email } = useLocalSearchParams();
  const [formValues, setFormValues] = useState({
    password:"",
    weightType:"",
    physique:"",
    name:"",
    bmiValue:0,
    email:"",
    gender:""
  });

  const [errors, setErrors] = useState({
    password: "",
    name:""
  });

  const [loading, setLoading] = useState(false);

  const physiques = [
    {value:'Athletic', key:"Athletic"},
    {value:'Non-Athletic', key:"Non-Athletic"}
  ]

  const getUserDetails = async()=>{
    try {
      const checkRef = doc(db, "users", email.toString().toLowerCase()); // Reference to the user's document
      const docSnap = await getDoc(checkRef); // Fetch the document
      if(docSnap.exists()){
        const user:any = docSnap.data()
        setFormValues(user)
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

  const updateUser = async () => {
    if (!email) {
      console.error("Email is required!");
      return;
    }
    setLoading(true)
    try {
      const docRef = doc(db, "users", `${email}`.toLowerCase()); // Reference to the user document
      await updateDoc(docRef, {
        password: formValues.password.trim(),
        name:formValues.name,
        physique: formValues.physique,
      });
      setLoading(false)
      Alert.alert("Success","Account updated successfully");
    } catch (error) {
      setLoading(false)
      Alert.alert("Error","Failed to Complete Account update, please try again");
    }
  };

  const validatePasswords = () => {
    let isValid = true;
    let newErrors = { password: "",name:""};

    if (formValues.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validatePasswords()) {
      updateUser()
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
        getUserDetails() 
      return () => {}
    }, [])
  )

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding:15
      }}

    >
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
        Edit Profile
      </Text>
      </TouchableOpacity>

      <View 
        style={{
          width:"100%",
          alignItems:"center",
          justifyContent:"space-between",
          flex:1
        }}
      >
        <ScrollView
          style={{
            flex:1,
            width:"100%"
          }}
        >
          <CustomTextInput
            title="Name"
            placeHolder="Enter Name"
            value={formValues.name}
            extraContainerStyles={{ marginVertical: 10 }}
            onChangeText={(text: string) =>
              setFormValues({ ...formValues, name: text })
            }
          />
          {errors.name ? <Text style={{ color: "red" }}>{errors.name}</Text> : null}

          <View
            style={{
              borderRadius:10,
              alignItems:"center",
              justifyContent:"center",
              borderWidth:1.5,
              borderColor:"black",
              flexDirection:"row",
              paddingHorizontal:10,
              paddingVertical:15,
              marginVertical:10,
              backgroundColor:"#dbdbd9"
            }}
          >
            <Text
              style={{
                fontWeight:"500",
                fontSize:18,
                color: "black",
                marginEnd:5
              }}
            >
              Gender:
            </Text>
            <View
              style={{flex:1,
                flexDirection:"row"
              }}
            >
              <Text
                style={{
                  fontSize:18,
                  color: "black",
                  marginHorizontal:5
                }}
              >
                {formValues.gender}
              </Text>
            </View>
          </View>

          <View
            style={{
              borderRadius:10,
              alignItems:"center",
              justifyContent:"center",
              borderWidth:1.5,
              borderColor:"black",
              flexDirection:"row",
              paddingHorizontal:10,
              paddingVertical:15,
              marginVertical:10,
              backgroundColor:"#dbdbd9"
            }}
          >
            <Text
              style={{
                fontWeight:"500",
                fontSize:18,
                color: "black",
                marginEnd:5
              }}
            >
              Email:
            </Text>
            <View
              style={{flex:1,
                flexDirection:"row"
              }}
            >
              <Text
                style={{
                  fontSize:18,
                  color: "black",
                  marginHorizontal:5
                }}
              >
                {formValues.email}
              </Text>
            </View>
          </View>

          <View
            style={{
              borderRadius:10,
              alignItems:"center",
              justifyContent:"center",
              borderWidth:1.5,
              borderColor:"black",
              flexDirection:"row",
              paddingHorizontal:10,
              paddingVertical:15,
              marginVertical:10,
              backgroundColor:"#dbdbd9"
            }}
          >
            <Text
              style={{
                fontWeight:"500",
                fontSize:18,
                color: "black",
                marginEnd:5
              }}
            >
              Weight Type:
            </Text>
            <View
              style={{flex:1,
                flexDirection:"row"
              }}
            >
              <Text
                style={{
                  fontSize:18,
                  color: "black",
                  marginHorizontal:5
                }}
              >
                {formValues.weightType}
              </Text>
            </View>
          </View>

          <View
            style={{
              borderRadius:10,
              alignItems:"center",
              justifyContent:"center",
              borderWidth:1.5,
              borderColor:"black",
              flexDirection:"row",
              paddingHorizontal:10,
              paddingVertical:15,
              marginVertical:10,
              backgroundColor:"#dbdbd9"
            }}
          >
            <Text
              style={{
                fontWeight:"500",
                fontSize:18,
                color: "black",
                marginEnd:5
              }}
            >
              BMI Value:
            </Text>
            <View
              style={{flex:1,
                flexDirection:"row"
              }}
            >
              <Text
                style={{
                  fontSize:18,
                  color: "black",
                  marginHorizontal:5
                }}
              >
                {formValues.bmiValue.toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Physique */}
          <View
            style={{
              borderRadius:10,
              alignItems:"center",
              justifyContent:"center",
              borderWidth:1.5,
              borderColor:"black",
              flexDirection:"row",
              paddingHorizontal:10,
              paddingVertical:15,
              marginVertical:10
            }}
          >
            <Text
              style={{
                fontWeight:"500",
                fontSize:18,
                color: "black",
                marginEnd:5
              }}
            >
              Physique:
            </Text>
            <View
              style={{flex:1,
                flexDirection:"row"
              }}
            >
              {physiques.map((item,index)=>(
                <Pressable
                  key={index}
                  style={{
                    flexDirection:"row",
                    marginEnd:10
                  }}
                  onPress={()=>{
                    setFormValues({
                      ...formValues,
                      physique:item.value
                    })
                  }}
                >
                  <View
                    style={{
                      height:20,
                      width:20,
                      borderRadius:6,
                      borderWidth:1,
                      borderColor:"#666666",
                      backgroundColor: formValues.physique === item.value?"black":"transparent"
                    }}
                  />
                  <Text
                    style={{
                      fontSize:18,
                      color: "#666666",
                      marginHorizontal:5
                    }}
                  >
                    {item.value}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>



          <CustomTextInput
            title="Password"
            placeHolder="Password"
            value={formValues.password}
            extraContainerStyles={{ marginVertical: 10 }}
            onChangeText={(text: string) =>
              setFormValues({ ...formValues, password: text })
            }
          />
          {errors.password ? <Text style={{ color: "red" }}>{errors.password}</Text> : null}


        </ScrollView>

      </View>

      <PrimaryButton
        title="SAVE"
        onPress={()=>{handleSubmit()}}
        extrabuttonStyles={{width:"100%"}}
        isLoading={loading}
      />
    </SafeAreaView>
  );
}
