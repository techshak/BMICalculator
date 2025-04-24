import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props:any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={28}
    viewBox="0 0 28 32"
    fill="none"
    {...props}
  >
    <Path
      fill={props.color || "#fff"}
      d="M14 16a8 8 0 0 0 8-8 8 8 0 0 0-8-8 8 8 0 0 0-8 8 8 8 0 0 0 8 8Zm5.6 2h-1.044c-1.387.637-2.931 1-4.556 1s-3.162-.363-4.556-1H8.4A8.402 8.402 0 0 0 0 26.4V29a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-2.6c0-4.637-3.762-8.4-8.4-8.4Z"
    />
  </Svg>
)
export { SvgComponent as ProfileIcon }
