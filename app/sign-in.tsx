import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useState } from "react";
import { useRouter } from "expo-router";
import { getDoc, doc } from "firebase/firestore";
import { db } from "@/utils/firebase";

export default function SignInScreen() {

  const router = useRouter()
  const [formValues, setFormValues] = useState({
    password:"",
    email:"",
  });

  const [errors, setErrors] = useState({
    password: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);


  const validateFields = () => {
    let isValid = true;
    let newErrors = { password: "", email: "" };

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!emailRegex.test(formValues.email.trim())) {
      newErrors.email = "Enter a valid email address.";
      isValid = false;
    }

    // Password Validation
    if (!formValues.password) {
      newErrors.password = "Password is required.";
      isValid = false;
    } else if (formValues.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (validateFields()) {
      setLoading(true)
      const docRef = doc(db, "users", formValues.email.trim().toLowerCase()); // Reference to the user document
      const docSnap = await getDoc(docRef); // Fetch the document
      if (docSnap.exists()) {
        const user = docSnap.data()
        if(user.email.toLowerCase() === formValues.email.trim().toLowerCase()  && `${user.password}` === formValues.password){
          setLoading(false)
          router.replace({
            pathname:"/(bottom-tabs)/dashboard",
            params: {email: formValues.email.trim().toLowerCase()}
          })
        }else{
          setLoading(false)
          Alert.alert("Error","Incorrect email and password combination, please try again");
        }
        
      }else{
        setLoading(false)
        Alert.alert("Error","Incorrect email and password combination, please try again");
      }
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
          Sign in
        </Text>
        <Text
          style={{
            color:"#666666",
            fontSize:12,
            marginVertical: 10
          }}
        >
          Sign-in with your email and password
        </Text>

          <CustomTextInput
            title="Email"
            placeHolder="Enter email"
            value={formValues.email}
            extraContainerStyles={{ marginVertical: 10 }}
            onChangeText={(text: string) =>
              setFormValues({ ...formValues, email: text })
            }
          />
          {errors.email ? <Text style={{ color: "red" }}>{errors.email}</Text> : null}
          <CustomTextInput
            title="Password"
            placeHolder="Enter password"
            value={formValues.password}
            extraContainerStyles={{ marginVertical: 10 }}
            onChangeText={(text: string) =>
              setFormValues({ ...formValues, password: text })
            }
        />
        {errors.password ? <Text style={{ color: "red" }}>{errors.password}</Text> : null}

        <View
          style={{
            flexDirection:'row',
            alignItems:"center",
            marginVertical: 10,
          }}
        >
          <Text
            style={{
              color:"#666666",
              fontSize:12,
              marginEnd:5
            }}
          >
            Forgot Password?
          </Text>
          <Text
            style={{
              color:"#4871CA",
              fontSize:18,
              textAlign:"center",
              fontWeight:"600"
            }}
            onPress={()=>router.navigate("/reset-password")}
          >
            Reset password
          </Text>
        </View>

      </View>

      <PrimaryButton
        title="SIGN IN"
        onPress={()=>{handleSubmit()}}
        extrabuttonStyles={{width:"100%"}}
        isLoading={loading}
      />
    </SafeAreaView>
  );
}
