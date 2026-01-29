import Entypo from "@expo/vector-icons/Entypo";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Image,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface ICard {
  id: number;
  title: string;
  img: any;
  style?: StyleProp<ViewStyle>;
}

const Card = ({ title, img, style }: ICard) => {
  const [active, setActive] = useState(false);
  return (
    <TouchableOpacity
      onPress={() => setActive(!active)}
      style={[
        {
          height: 200,
          borderRadius: 12,
          overflow: "hidden", // important for borderRadius
          position: "relative",
          borderColor: active ? "#D4A373" : "transparent",
        },
        style,
      ]}
      className="border-2 border-transparent"
    >
      {active && (
        <View className="w-8 rounded-full h-10 flex justify-center items-center bg-[#D4A373] absolute top-5 right-5 z-40 ">
          <Entypo name="check" color={"#fff"} />
        </View>
      )}
      <Image
        source={img}
        style={{ width: "100%", height: "100%" }}
        resizeMode="cover"
      />
      <LinearGradient
        colors={["#00000001", "#00000099"]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <Text
        style={{
          position: "absolute",
          bottom: 10,
          left: 10,
          color: "white",
          fontSize: 16,
          fontWeight: "600",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Card;
