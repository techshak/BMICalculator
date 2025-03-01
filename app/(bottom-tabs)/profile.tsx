import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useRouter } from "expo-router";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";

export default function Profile() {
  const router = useRouter()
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
      </View>
    </SafeAreaView>
  );
}
