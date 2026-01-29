import React, { ReactNode } from "react";
import { Text, TouchableOpacity } from "react-native";

interface IButton {
  title: string;
  children?: ReactNode;
  className?: string;
  textColor?: string;

}

const Button = ({ title, children, className, textColor }: IButton) => {
  return (
    <TouchableOpacity
      className={`flex-row items-center justify-center gap-2 px-5 py-4 bg-[#D4A373] rounded-[20px] ${className || ""}`}
    >
      <Text
        style={{
          color: textColor ? textColor : "#fff",
        }}
        className={`font-semibold text-cente`}
      >
        {title}
      </Text>
      {children && children}
    </TouchableOpacity>
  );
};

export default Button;
