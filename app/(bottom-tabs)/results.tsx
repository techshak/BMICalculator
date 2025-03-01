import { Pressable, ScrollView, Text, TextInput, View, StyleSheet } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import * as Progress from 'react-native-progress';

export default function Results() {
  const router = useRouter()
  const [progress, setProgress] = useState(0.4)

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
          Home
        </Text>
        <AnimatedCircularProgress
          size={200}
          width={15}
          fill={50}
          tintColor="#00e0ff"
          lineCap="round"
          arcSweepAngle={180}
          rotation={270}
          onAnimationComplete={() => console.log('onAnimationComplete')}
          backgroundColor="#3d5875" 
        />

      </View>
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