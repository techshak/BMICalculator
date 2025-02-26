import { Pressable, Text, TextInput, View } from "react-native";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "@/components/Button";
import { useRouter } from "expo-router";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter()
  const[weight, setWeight] = useState({
    weight:100,
    type:"Kg"
  });
  const weightTypes =[
    {key:"Kg",value:"Kg"},
    {key:"Lb",value:"Lb"}
  ];
  const [age, setAge]= useState(20)

  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding:15
      }}

    >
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
      {/* Weight */}
      <View
        style={{
          borderRadius:10,
          borderWidth:1.5,
          borderColor:"black",
          padding:5,
          marginBottom:10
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
          maxHeight:80,
          flex:3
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
              height:15,
              width:15,
              borderRadius:25,
              alignItems:"center",
              justifyContent:"center"
            }}
            onPress={()=>setWeight({
              ...weight,
              weight:Number(weight.weight)+1
            })}
          >
            <MaterialIcons name="add" size={10} color="white" />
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
              height:15,
              width:15,
              borderRadius:25,
              alignItems:"center",
              justifyContent:"center"
            }}
            onPress={()=>setWeight({
              ...weight,
              weight:Number(weight.weight)-1
            })}
          >
            <MaterialIcons name="remove" size={10} color="white" />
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
          maxHeight:80,
          flex:3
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
              height:15,
              width:15,
              borderRadius:25,
              alignItems:"center",
              justifyContent:"center"
            }}
            onPress={()=>setAge(age+1)}
          >
            <MaterialIcons name="add" size={10} color="white" />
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
              height:15,
              width:15,
              borderRadius:25,
              alignItems:"center",
              justifyContent:"center"
            }}
            onPress={()=>setAge(age-1)}
          >
            <MaterialIcons name="remove" size={10} color="white" />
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
          maxHeight:80,
          flex:3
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
            Male
          </Text>
        </View>
        <View style={{flex:1}}/>
      </View>
    </SafeAreaView>
  );
}
