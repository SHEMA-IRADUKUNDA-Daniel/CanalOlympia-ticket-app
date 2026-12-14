import { cssInterop } from "nativewind";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

// NativeWind styles React Native's own components automatically; third-party
// components need to be told to turn `className` into `style`.
cssInterop(LinearGradient, { className: "style" });
cssInterop(BlurView, { className: "style" });
