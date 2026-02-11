import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AlertsScreenProps {
  navigation: any;
}

export default function AlertsScreen({ navigation }: AlertsScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-4xl mb-3">🔔</Text>
        <Text className="text-2xl font-bold text-green-900 text-center">
          การแจ้งเตือน
        </Text>
        <Text className="text-lg text-green-700 text-center mt-2">
          แจ้งเตือนสภาพอากาศจะแสดงที่นี่
        </Text>
      </View>
    </SafeAreaView>
  );
}
