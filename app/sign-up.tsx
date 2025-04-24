import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useState } from "react";
import { useRouter } from "expo-router";
import { getDoc, setDoc, doc } from "firebase/firestore";
import { db } from "@/utils/firebase";

export default function SignUpScreen() {

  const router = useRouter()
  const [formValues, setFormValues] = useState({
    name:"",
    email:"",
    gender:"",
    physique:""
  });
  const genders = [
    {value:'Male', key:"Male"},
    {value:'Female', key:"Female"}
  ]
  const physiques = [
    {value:'Athletic', key:"Athletic"},
    {value:'Non-Athletic', key:"Non-Athletic"}
  ]
  const [loading, setLoading] = useState(false);
  
  const sendEmail = async(randomNumber:string)=>{
    fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": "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",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sender: { name: "BMI Calculator", email: "carrowayjim379@gmail.com" },
        to: [{ email:formValues.email }],
        subject: "Welcome to BMI Calculator",
        textContent: `Hello, here is your OTP ${randomNumber}`
      })
    })
    .then(response => {response.json()})
    .then(data => {
      console.log("Email sent!", data, formValues.email)
      setLoading(false)
      router.navigate({
        pathname:"/verify-otp",
        params: {email: formValues.email}
      })
    })
    .catch(error => {
      console.error("Error:", error)
      setLoading(false)
    });
  }

  const sendDataToFirebase = async () => {
    try {
      const checkRef = doc(db, "users", formValues.email.toLowerCase()); // Reference to the user's document
      const docSnap = await getDoc(checkRef); // Fetch the document
      if (docSnap.exists()) {
        const user = docSnap.data()
        if(user.password){
          Alert.alert("Error","This email is already registered! Please use another.");
        }else{
          router.navigate({
            pathname:"/create-password",
            params:{email:formValues.email.toLowerCase()}
          })
        }
        setLoading(false)
        return;
      }

      // Use email as the document ID
      const docRef = doc(db, "users", formValues.email.toLowerCase());
      const randomSixDigitNumber = Math.floor(100000 + Math.random() * 900000);
  
      await setDoc(docRef, {
        name: formValues.name,
        email: formValues.email,
        gender:formValues.gender,
        physique:formValues.physique,
        accountCode : randomSixDigitNumber
      })
      sendEmail(`${randomSixDigitNumber}`)
    } catch (error) {
      setLoading(false)
      console.error("Error writing document: ", error);
    }
  };


  const handleSubmit = () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formValues.name) {
      Alert.alert("Warning", "Please provide a name");
    } else if (!formValues.email) {
      Alert.alert("Warning", "Please provide an email address");
    } else if (!emailRegex.test(formValues.email)) {
      Alert.alert("Warning", "Please provide a valid email address 1");
    } else if (!formValues.gender) {
      Alert.alert("Warning", "Please select a gender");
    } else if (!formValues.physique) {
      Alert.alert("Warning", "Please select a physique");
    } else {
      setLoading(true)
      sendDataToFirebase()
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
          Sign Up
        </Text>
        <CustomTextInput
          title="Name"
          placeHolder="Enter your name"
          value={formValues.name}
          extraContainerStyles={{marginVertical:10}}
          onChangeText={(text:string)=>setFormValues({
            ...formValues,
            name:text
          })}
        />
        <CustomTextInput
          title="Email"
          placeHolder="Enter your best email"
          value={formValues.email}
          extraContainerStyles={{marginVertical:10}}
          onChangeText={(text:string)=>setFormValues({
            ...formValues,
            email:text
          })}
        />
        {/* Gender */}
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
            Gender:
          </Text>
          <View
            style={{flex:1,
              flexDirection:"row"
            }}
          >
            {genders.map((item,index)=>(
              <Pressable
                key={index}
                style={{
                  flexDirection:"row",
                  marginEnd:10
                }}
                onPress={()=>{
                  setFormValues({
                    ...formValues,
                    gender:item.value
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
                    backgroundColor: formValues.gender === item.value?"black":"transparent"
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
      </View>

      <View>
        <Text
          style={{
            color:"#666666",
            fontSize:16,
            marginVertical: 10
          }}
        >
          I would like to receive your newsletter and other promotional information.
        </Text>
        <PrimaryButton
          title="SIGN UP"
          isLoading={loading}
          onPress={()=>{handleSubmit()}}
        />
        <Text
          style={{
            color:"#4871CA",
            fontSize:18,
            marginVertical: 10,
            textAlign:"center",
            fontWeight:"600"
          }}
          onPress={()=>router.push("/sign-in")}
        >
          I already have an account
        </Text>
      </View>
    </SafeAreaView>
  );
}
