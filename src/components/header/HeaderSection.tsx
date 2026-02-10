import { Text, View } from "react-native";

export default function HeaderSection({ title }: { title: string }) {
  return (
    <View className="px-5 mt-6 mb-2">
      <Text className="text-sm font-bold text-green-800 uppercase tracking-wider">
        {title}
      </Text>
    </View>
  );
}