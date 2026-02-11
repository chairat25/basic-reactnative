import { Text, View } from "react-native";
interface HeaderSectionProps {
    title: string;
}

export default function HeaderSection({ title }: HeaderSectionProps) {
    return (
        <View className="px-5 mt-6 mb-2">
            <Text className="text-sm font-bold text-green-800 uppercase tracking-wider">
                {title}
            </Text>
        </View>
    );
}