import { HapticTab } from "@/components/HapticTab";
import BlurTabBarBackground from "@/components/TabBarBackground";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {CustomTabButton} from "@/components/CustomTabBar";
import BmiIcon from "@/assets/icons/Bmi";
import { ProfileIcon } from "@/assets/icons/Profile";

export default function TabLayout() {
  return(
    <Tabs
      screenOptions={{
        tabBarLabelStyle: {
          fontSize: 10,
          textTransform: 'capitalize',
          marginTop:3
        },
        tabBarActiveTintColor: 'black',
        tabBarInactiveTintColor: 'white',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: BlurTabBarBackground,
        tabBarStyle: { 
        backgroundColor: '#000',
        borderTopLeftRadius:20,
        borderTopRightRadius:20,
        height: 65,
        // ...Platform.select({
        //   ios: {
        //     shadowColor: '#000',
        //     shadowOffset: { width: 0, height: 10 },
        //     shadowOpacity: 0.12,
        //     shadowRadius: 3,
        //   },
        //   android: {
        //     elevation: 5,
        //   },
        // }),
      }
      }}
    >
       <Tabs.Screen
          name="dashboard"
          options={{
            title: 'Calculator',
            tabBarIcon: ({ focused }) => <BmiIcon color={focused ? 'black' : 'white'} size={24}/>,
            tabBarButton: (props) => <CustomTabButton {...props} />,
          }}
        />
        <Tabs.Screen
          name="results"
          options={{
            title: 'Results',
            tabBarIcon: ({ focused }) => <MaterialIcons name="edit-document" color={focused ? 'black' : 'white'} size={28} />,
            tabBarButton: (props) => <CustomTabButton {...props} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ focused }) => <ProfileIcon name="home" color={focused ? 'black' : 'white'} size={24} />,
            tabBarButton: (props) => <CustomTabButton {...props} />,
          }}
        />
    </Tabs>
  )
}