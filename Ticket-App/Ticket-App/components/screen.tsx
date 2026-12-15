import { View } from "react-native";

// Soft red light under the screen line, as in the Seats design. The large
// coloured shadow does the blur on iOS and web; Android shows the soft pill.
const Screen = () => {
  return (
    <View
      className="self-center rounded-full"
      style={{
        width: "84%",
        height: 26,
        marginTop: 10,
        backgroundColor: "rgba(188,0,46,0.35)",
        shadowColor: "#BC002E",
        shadowOpacity: 0.9,
        shadowRadius: 22,
        shadowOffset: { width: 0, height: 4 },
      }}
    />
  );
};
export default Screen;
