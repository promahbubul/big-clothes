import FontAwsome6 from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import Button from "../ui/buttons/Button";

const Footer = () => {
  return (
    <LinearGradient
      className="w-full h-max pt-12 pb-8 fixed bottom-0 left-0 "
      colors={["#FEFAE000", "#FEFAE0cc", "#FEFAE0"]}
    >
      <Button title="Continue">
        <FontAwsome6 name="arrow-right" size={16} color="#fff" />
      </Button>
      <Button
        textColor="#9CA3AF"
        className="bg-transparent"
        title="Skip for now"
      ></Button>
    </LinearGradient>
  );
};

export default Footer;
