import React from "react";
import { Text, View } from "react-native";

const Header = () => {
  return (
    <View className="mt-8">
      <Text className="text-[#111827] text-4xl font-bold">
        What&apos;s your vibe?
      </Text>
      <Text
        style={{ fontFamily: "PlusJakartaSans_300Light" }}
        className="text-base font-light  text-[#6B7280] mt-3"
      >
        Select the styles that resonate with you most. We&apos;ll curate outfits
        just for you.
      </Text>
    </View>
  );
};

export default Header;
