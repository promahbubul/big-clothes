import { Card, Footer, Header } from "@/components/splashOne";
import { dressCategory } from "@/constant/splash";
import React from "react";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SplashOne = () => {
  // const screenWidth = Dimensions.get("window").width;
  // const numColumns = 2;

  return (
    <SafeAreaView className="flex-1 p-10">
      <View className=" flex-1 p-5">
        {/* Progress Bar */}
        <View className="h-2 rounded-full w-full bg-[#E7E5E4]">
          <View className="w-1/2 bg-[#D4A373] h-full rounded-full"></View>
        </View>
        <Header />
        <FlatList
          data={dressCategory}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Card {...item} style={{ flex: 1, margin: 8 }} />
          )}
          contentContainerStyle={{
            paddingHorizontal: 8,
            paddingVertical: 16,
          }}
          showsVerticalScrollIndicator={false}
        />
        <Footer />
      </View>
    </SafeAreaView>
  );
};

export default SplashOne;
