import { ActivityIndicator, Pressable, Text, ViewStyle } from "react-native"

const PrimaryButton=(props:{
  title:string,
  onPress:()=>void,
  extrabuttonStyles?:ViewStyle,
  textColor?:string,
  isLoading?: boolean,
})=>{
  return(
    <Pressable
      style={{
        backgroundColor:"black",
        height:65,
        borderRadius:100,
        alignItems:"center",
        justifyContent:"center",
        ...props.extrabuttonStyles
      }}
      onPress={props.onPress}
      disabled={props.isLoading}
    >
      {props.isLoading?
        <ActivityIndicator color={"#fff"}/>
      :
      <Text
        style={{
          fontWeight:"600",
          fontSize:20,
          color: props.textColor || "white",
          width:"100%",
          textAlign:"center"
        }}
      >
        {props.title}
      </Text>
      }
    </Pressable>
  )
}
export default PrimaryButton;