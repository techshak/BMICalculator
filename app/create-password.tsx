import { Alert, Modal, Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import CustomTextInput from "@/components/TextInput";
import { useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";

export default function CreatePasswordScreen() {

  const router = useRouter();
  const { email } = useLocalSearchParams();
  const [formValues, setFormValues] = useState({
    password:"",
    verifyPassword:"",
  });

  const [errors, setErrors] = useState({
    password: "",
    verifyPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const updateUserPassword = async () => {
   
    if (!email) {
      console.error("Email is required!");
      return;
    }
    if(formValues.password.trim() !== formValues.verifyPassword.trim()){
      Alert.alert("Error","Passwords do not match");
      return
    }
    setLoading(true)
    try {
      const docRef = doc(db, "users", `${email}`.toLowerCase()); // Reference to the user document
      await updateDoc(docRef, {
        password: formValues.password.trim(), // Adding the new field
      });
      setLoading(false)
      setShowModal(true)
    } catch (error) {
      setLoading(false)
      Alert.alert("Error","Failed to Complete Account setup, please try again");
    }
  };


  const validatePasswords = () => {
    let isValid = true;
    let newErrors = { password: "", verifyPassword: "" };

    if (formValues.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
      isValid = false;
    }

    if (formValues.verifyPassword.length < 6) {
      newErrors.verifyPassword = "Password must be at least 6 characters.";
      isValid = false;
    }

    if (formValues.password !== formValues.verifyPassword) {
      newErrors.verifyPassword = "Passwords do not match.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validatePasswords()) {
      updateUserPassword()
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
          Create Password
        </Text>
        <Text
          style={{
            color:"#666666",
            fontSize:12,
            marginVertical: 10
          }}
        >
          Create a password to login
        </Text>
         <CustomTextInput
        title="Enter password"
        placeHolder="Enter password"
        value={formValues.password}
        extraContainerStyles={{ marginVertical: 10 }}
        onChangeText={(text: string) =>
          setFormValues({ ...formValues, password: text })
        }
      />
      {errors.password ? <Text style={{ color: "red" }}>{errors.password}</Text> : null}

      <CustomTextInput
        title="Confirm password"
        placeHolder="Repeat password"
        value={formValues.verifyPassword}
        extraContainerStyles={{ marginVertical: 10 }}
        onChangeText={(text: string) =>
          setFormValues({ ...formValues, verifyPassword: text })
        }
      />
      {errors.verifyPassword ? <Text style={{ color: "red" }}>{errors.verifyPassword}</Text> : null}

      </View>

      <PrimaryButton
        title="SUBMIT"
        onPress={()=>{handleSubmit()}}
        extrabuttonStyles={{width:"100%"}}
        isLoading={loading}
      />
      <Modal
        visible={showModal}
      >
				<View
					style={{
						alignItems:"center",
						justifyContent:"center",
						flex:1,
						padding:15
					}}
				>

					<View
						style={{
							alignItems:"center",
							justifyContent:"center",
							backgroundColor:"white",
							borderRadius: 10,
							padding:15,
							width:"100%",
							shadowColor: "#000",
							shadowOffset: { width: 0, height: 4 }, 
							shadowOpacity: 0.2, 
							shadowRadius: 4, 
							elevation: 5, 
						}}
					>
						<Text
							style={{
								color:"black",
								fontWeight:"600",
								fontSize:34,
								marginBottom:15
							}}
						>
							Congratulations!
						</Text>
						<Text
							style={{
								color:"#666666",
								fontSize:18,
								marginBottom: 10,
								textAlign:"center"
							}}
						>
							Let’s begin your BMI calculation journey! To provide you with accurate results and personalized insights, we’ll need some basic information about you. It only takes a moment, and we’ll guide you through each step.
						</Text>
						<PrimaryButton 
							title="START"
							onPress={()=>{
                router.replace({
                  pathname:"/(bottom-tabs)/dashboard",
                  params: {email: email.toString().toLowerCase()}
                })
              }}
							extrabuttonStyles={{width:"100%"}}
						/>
					</View>
				</View>
      </Modal>
    </SafeAreaView>
  );
}
