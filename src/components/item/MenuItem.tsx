import { ChevronRight } from "lucide-react-native";
import { Switch, Text, TouchableOpacity, View } from "react-native";

export default function MenuItem({
    icon: Icon,
    label,
    value,
    onPress,
    isToggle = false,
    toggleValue = false,
    onToggle,
    isDestructive = false,
}: {
    icon: any;
    label: string;
    value?: string;
    onPress?: () => void;
    isToggle?: boolean;
    toggleValue?: boolean;
    onToggle?: (val: boolean) => void;
    isDestructive?: boolean;
}) {
    return (
        <>
          <TouchableOpacity
            activeOpacity={isToggle ? 1 : 0.7}
            onPress={isToggle ? () => onToggle && onToggle(!toggleValue) : onPress}
            className="flex-row items-center justify-between px-5 py-4 bg-white border-b border-gray-100 min-h-[56px]"
        >
            <View className="flex-row items-center flex-1 mr-4">
                <View className={`w-10 h-10 rounded-full items-center justify-center ${isDestructive ? 'bg-red-50' : 'bg-green-50'}`}>
                    <Icon size={22} color={isDestructive ? '#DC2626' : '#15803D'} strokeWidth={2} />
                </View>
                <Text className={`text-lg font-medium ml-4 ${isDestructive ? 'text-red-600' : 'text-gray-800'}`}>
                    {label}
                </Text>
            </View>

            {/* Right Side Logic */}
            {isToggle ? (
                <Switch
                    value={toggleValue}
                    onValueChange={onToggle}
                    trackColor={{ false: '#D1D5DB', true: '#15803D' }}
                    thumbColor={'#FFFFFF'}
                    ios_backgroundColor="#D1D5DB"
                />
            ) : (
                <View className="flex-row items-center">
                    {value && (
                        <Text className="text-base text-gray-500 mr-2">
                            {value}
                        </Text>
                    )}
                    {!isDestructive && (
                        <ChevronRight size={20} color="#9CA3AF" />
                    )}
                </View>
            )}
        </TouchableOpacity>
        </>
      
    );
}
