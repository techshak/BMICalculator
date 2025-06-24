import { TextInput, View, Text, ViewStyle, KeyboardType } from "react-native"

const CustomTextInput=(props:{
  title:string,
  value:string,
  onChangeText?: ((text: string) => void),
  placeHolder?:string,
  isPassword?: boolean,
  extraContainerStyles?:ViewStyle
  keyboardType?: KeyboardType,
  maxLength?:number,
  editable?:boolean,
})=>{
  return(
    <View
      style={{
        borderRadius:10,
        alignItems:"center",
        justifyContent:"center",
        borderWidth:1.5,
        borderColor:"black",
        flexDirection:"row",
        paddingHorizontal:10,
        height:55,
        ...props.extraContainerStyles,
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
        {props.title}:
      </Text>
      <TextInput
        style={{
          flex:1,
          fontSize:18,
        }}
        placeholder={props.placeHolder || "Enter here"}
        value={props.value}
        onChangeText={props.onChangeText}
        secureTextEntry={props.isPassword}
        keyboardType={props.keyboardType || "default"}
        maxLength={props.maxLength}
        editable={props.editable || true}
      />
    </View>
  )
}
export default CustomTextInput;