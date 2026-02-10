import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Moon,
    Type,
    Bell,
    CloudRain,
    Thermometer,
    MapPin,
    Sprout,
    HelpCircle,
    Info,
    ChevronRight,
    LogOut,
    Phone,
} from 'lucide-react-native';
import MenuItem from '../components/item/MenuItem';
import HeaderSection from '../components/header/HeaderSection';

export default function SettingsScreen() {
    // ─── STATE MOCKUP ───
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isLargeFont, setIsLargeFont] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [rainAlert, setRainAlert] = useState(true);
    const [stormAlert, setStormAlert] = useState(true);
    const [heatAlert, setHeatAlert] = useState(true);

    // Mock User Data
    const user = {
        name: 'ลุงสมชาย ใจดี',
        location: 'อ.แม่ริม จ.เชียงใหม่',
        avatarUrl: 'https://i.pravatar.cc/150?img=11', // รูปตัวอย่าง
    };

    const handleToggle = (setter: React.Dispatch<React.SetStateAction<boolean>>, value: boolean) => {
        // เพิ่ม feedback หรือบันทึกค่าลง Storage ที่นี่
        setter(!value);
    };

    const handleLogout = () => {
        Alert.alert(
            'ออกจากระบบ',
            'คุณต้องการออกจากระบบใช่หรือไม่?',
            [
                { text: 'ยกเลิก', style: 'cancel' },
                { text: 'ออกจากระบบ', style: 'destructive', onPress: () => console.log('Logged out') },
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="pb-10"
            >
                {/* ─── HEADER ─── */}
                <View className="px-5 py-4 bg-white shadow-sm mb-2">
                    <Text className="text-3xl font-bold text-green-900">ตั้งค่า</Text>
                </View>

                {/* ─── 1. USER PROFILE ─── */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    className="flex-row items-center p-5 bg-white mb-2"
                >
                    <Image
                        source={{ uri: user.avatarUrl }}
                        className="w-16 h-16 rounded-full bg-gray-200 border-2 border-green-100"
                    />
                    <View className="ml-4 flex-1">
                        <Text className="text-xl font-bold text-gray-900 mb-1">
                            {user.name}
                        </Text>
                        <View className="flex-row items-center">
                            <MapPin size={14} color="#6B7280" />
                            <Text className="text-sm text-gray-500 ml-1">
                                {user.location}
                            </Text>
                        </View>
                    </View>
                    <View className="bg-green-50 px-3 py-1.5 rounded-full">
                        <Text className="text-green-700 font-bold text-sm">แก้ไข</Text>
                    </View>
                </TouchableOpacity>

                {/* ─── 2. DISPLAY SETTINGS ─── */}
                <HeaderSection title="การแสดงผล" />
                <View className="bg-white border-t border-b border-gray-100">
                    <MenuItem
                        icon={Moon}
                        label="โหมดมืด"
                        isToggle
                        toggleValue={isDarkMode}
                        onToggle={() => handleToggle(setIsDarkMode, isDarkMode)}
                    />
                    <MenuItem
                        icon={Type}
                        label="ขนาดตัวอักษร"
                        value={isLargeFont ? 'ใหญ่' : 'ปกติ'}
                        onPress={() => handleToggle(setIsLargeFont, isLargeFont)}
                    />
                </View>

                {/* ─── 3. NOTIFICATIONS ─── */}
                <HeaderSection title="การแจ้งเตือน" />
                <View className="bg-white border-t border-b border-gray-100">
                    <MenuItem
                        icon={Bell}
                        label="แจ้งเตือนทั้งหมด"
                        isToggle
                        toggleValue={notificationsEnabled}
                        onToggle={() => handleToggle(setNotificationsEnabled, notificationsEnabled)}
                    />
                    {notificationsEnabled && (
                        <>
                            <MenuItem
                                icon={CloudRain}
                                label="เตือนฝนตก"
                                isToggle
                                toggleValue={rainAlert}
                                onToggle={() => handleToggle(setRainAlert, rainAlert)}
                            />
                            <MenuItem
                                icon={CloudRain}
                                label="เตือนพายุฤดูร้อน"
                                isToggle
                                toggleValue={stormAlert}
                                onToggle={() => handleToggle(setStormAlert, stormAlert)}
                            />
                            <MenuItem
                                icon={Thermometer}
                                label="เตือนอากาศร้อนจัด"
                                isToggle
                                toggleValue={heatAlert}
                                onToggle={() => handleToggle(setHeatAlert, heatAlert)}
                            />
                        </>
                    )}
                </View>

                {/* ─── 4. USAGE & FARM ─── */}
                <HeaderSection title="ข้อมูลการเกษตร" />
                <View className="bg-white border-t border-b border-gray-100">
                    <MenuItem
                        icon={Sprout}
                        label="ประเภทพืชที่ปลูก"
                        value="ข้าวนาปี"
                        onPress={() => console.log('Edit crop')}
                    />
                    <MenuItem
                        icon={MapPin}
                        label="พื้นที่แปลงเกษตร"
                        value="5 ไร่"
                        onPress={() => console.log('Edit area')}
                    />
                </View>

                {/* ─── 5. HELP & SUPPORT ─── */}
                <HeaderSection title="ช่วยเหลือ" />
                <View className="bg-white border-t border-b border-gray-100">
                    <MenuItem
                        icon={HelpCircle}
                        label="วิธีการใช้งาน"
                        onPress={() => console.log('Open guide')}
                    />
                    <MenuItem
                        icon={Phone}
                        label="ติดต่อ / แจ้งปัญหา"
                        onPress={() => console.log('Contact support')}
                    />
                </View>

                {/* ─── 6. ABOUT ─── */}
                <HeaderSection title="เกี่ยวกับแอป" />
                <View className="bg-white border-t border-b border-gray-100">
                    <MenuItem
                        icon={Info}
                        label="เวอร์ชันแอปพลิเคชัน"
                        value="1.0.0"
                        onPress={() => { }}
                    />
                    <MenuItem
                        icon={CloudRain}
                        label="ข้อมูลสภาพอากาศจาก"
                        value="กรมอุตุนิยมวิทยา"
                        onPress={() => { }}
                    />
                </View>

                {/* ─── LOGOUT ─── */}
                <View className="mt-8 px-5">
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="bg-red-50 border border-red-100 rounded-xl py-4 flex-row justify-center items-center"
                    >
                        <LogOut size={20} color="##DC2626" />
                        <Text className="text-red-600 font-bold text-lg ml-2">
                            ออกจากระบบ
                        </Text>
                    </TouchableOpacity>
                    <Text className="text-center text-gray-400 mt-4 text-sm">
                        Smart Farmer App v1.0.0 (Build 2026.02.10)
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
