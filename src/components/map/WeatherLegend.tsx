import React from 'react';
import { View, Text } from 'react-native';

export default function WeatherLegend() {
  return (
    <View className="bg-white/90 rounded-xl p-3 absolute bottom-5 left-5 shadow-sm border border-gray-100">
      <Text className="text-xs font-bold text-gray-500 mb-2 uppercase">
        ดัชนีสภาพอากาศ
      </Text>
      <View className="flex-row items-center mb-1.5">
        <View className="w-3 h-3 rounded-full bg-red-400 mr-2" />
        <Text className="text-xs text-gray-700">ร้อน (>35°C)</Text>
      </View>
      <View className="flex-row items-center mb-1.5">
        <View className="w-3 h-3 rounded-full bg-green-500 mr-2" />
        <Text className="text-xs text-gray-700">ปกติ (เหมาะสม)</Text>
      </View>
      <View className="flex-row items-center mb-1.5">
        <View className="w-3 h-3 rounded-full bg-blue-400 mr-2" />
        <Text className="text-xs text-gray-700">เย็น ({'<'}25°C)</Text>
      </View>
      <View className="flex-row items-center">
        <View className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
        <Text className="text-xs text-gray-700">ฝนตก / เสี่ยงโรค</Text>
      </View>
    </View>
  );
}
