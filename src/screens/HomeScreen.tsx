import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Sun,
  CloudRain,
  Droplets,
  Wind,
  Thermometer,
  MapPin,
  ChevronRight,
  AlertTriangle,
  CalendarDays,
  Navigation,
} from 'lucide-react-native';

// ──────────────────────────────────────────────
// MOCK DATA — จะแทนที่ด้วย API จริงภายหลัง
// แยกข้อมูลออกจาก UI เพื่อให้ง่ายต่อการเปลี่ยนแปลง
// ──────────────────────────────────────────────
type RecommendationType = 'safe' | 'warning' | 'danger';
type HeatSeverity = 'normal' | 'high' | 'extreme';

const MOCK_WEATHER = {
  location: 'อ.เมือง จ.เชียงใหม่',
  date: 'วันจันทร์ที่ 10 ก.พ. 2569',
  current: {
    temp: 34,
    high: 36,
    low: 24,
    description: 'แดดจัด มีเมฆบ้าง',
    icon: 'sun' as const,
  },
  recommendation: {
    type: 'warning' as RecommendationType,
    title: '⚠️ ควรระวัง',
    message: 'อากาศร้อนจัดช่วงบ่าย ไม่ควรฉีดพ่นยาช่วง 11:00–15:00\nควรรดน้ำช่วงเช้าหรือเย็น',
  },
  summary: {
    rainChance: 15, // เปอร์เซ็นต์
    rainLabel: 'โอกาสฝนตกน้อย',
    windCondition: 'ลมอ่อน เหมาะกับการพ่นยา',
    windSafe: true,
    heatLevel: 'ร้อนจัด',
    heatSeverity: 'high' as HeatSeverity,
  },
};

// ──────────────────────────────────────────────
// Weather Icon Component
// ใช้ไอคอนขนาดใหญ่เพื่อให้ผู้ใช้สูงอายุเห็นชัด
// ──────────────────────────────────────────────
function WeatherIcon({ type, size = 48 }: { type: string; size?: number }) {
  const iconColor = type === 'sun' ? '#F59E0B' : '#60A5FA';
  switch (type) {
    case 'rain':
      return <CloudRain size={size} color={iconColor} strokeWidth={2} />;
    case 'sun':
    default:
      return <Sun size={size} color={iconColor} strokeWidth={2} />;
  }
}

// ──────────────────────────────────────────────
// MAIN HOME SCREEN COMPONENT
// ──────────────────────────────────────────────
export default function HomeScreen() {
  const weather = MOCK_WEATHER;

  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* ─────────────────────────────────────
            SECTION 1: Header
            แสดงชื่อแอป + ตำแหน่งที่ตั้งปัจจุบัน
            ใช้ font ใหญ่ + ชื่อที่เข้าใจง่าย
        ───────────────────────────────────── */}
        <View className="px-5 pt-4 pb-3">
          <Text className="text-3xl font-bold text-green-900">
            🌾 ชาวนาอัจฉริยะ
          </Text>
          <View className="flex-row items-center mt-2">
            <MapPin size={20} color="#15803D" strokeWidth={2.5} />
            <Text className="text-lg text-green-700 ml-1.5 font-medium">
              {weather.location}
            </Text>
          </View>
          <Text className="text-base text-green-600 mt-1">
            {weather.date}
          </Text>
        </View>

        {/* ─────────────────────────────────────
            SECTION 2: Today's Weather Card
            การ์ดหลัก — ข้อมูลสำคัญที่สุด
            ผู้ใช้ต้องเข้าใจใน 5 วินาที
            ใช้สีเข้ม + ตัวหนังสือใหญ่
        ───────────────────────────────────── */}
        <View className="mx-5 mt-3 bg-white rounded-3xl p-6 shadow-md border border-green-100">
          {/* ไอคอน + อุณหภูมิ */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <WeatherIcon type={weather.current.icon} size={56} />
              <View className="ml-4">
                <Text className="text-5xl font-bold text-gray-900">
                  {weather.current.temp}°
                </Text>
                <Text className="text-base text-gray-500 mt-0.5">
                  เซลเซียส
                </Text>
              </View>
            </View>

            {/* สูงสุด / ต่ำสุด */}
            <View className="items-end">
              <View className="flex-row items-center">
                <Text className="text-lg font-semibold text-red-500">
                  ↑ {weather.current.high}°
                </Text>
              </View>
              <View className="flex-row items-center mt-1">
                <Text className="text-lg font-semibold text-blue-500">
                  ↓ {weather.current.low}°
                </Text>
              </View>
            </View>
          </View>

          {/* คำอธิบายสภาพอากาศ — ภาษาชาวบ้าน */}
          <View className="mt-4 bg-amber-50 rounded-2xl px-4 py-3">
            <Text className="text-xl font-semibold text-amber-900 text-center">
              {weather.current.description}
            </Text>
          </View>
        </View>

        {/* ─────────────────────────────────────
            SECTION 3: Recommendation Section
            คำแนะนำที่อ่านง่าย ชัดเจน
            ใช้สีเตือนตามระดับความรุนแรง
            ไอคอน + ข้อความ เสมอ
        ───────────────────────────────────── */}
        <View
          className={`mx-5 mt-4 rounded-3xl p-5 border-2 ${
            weather.recommendation.type === 'danger'
              ? 'bg-red-50 border-red-300'
              : weather.recommendation.type === 'warning'
              ? 'bg-orange-50 border-orange-300'
              : 'bg-green-50 border-green-300'
          }`}
        >
          <View className="flex-row items-center mb-2">
            <AlertTriangle
              size={28}
              color={
                weather.recommendation.type === 'danger'
                  ? '#DC2626'
                  : weather.recommendation.type === 'warning'
                  ? '#EA580C'
                  : '#16A34A'
              }
              strokeWidth={2.5}
            />
            <Text
              className={`text-xl font-bold ml-2 ${
                weather.recommendation.type === 'danger'
                  ? 'text-red-700'
                  : weather.recommendation.type === 'warning'
                  ? 'text-orange-700'
                  : 'text-green-700'
              }`}
            >
              {weather.recommendation.title}
            </Text>
          </View>
          <Text
            className={`text-lg leading-7 ${
              weather.recommendation.type === 'danger'
                ? 'text-red-800'
                : weather.recommendation.type === 'warning'
                ? 'text-orange-800'
                : 'text-green-800'
            }`}
          >
            {weather.recommendation.message}
          </Text>
        </View>

        {/* ─────────────────────────────────────
            SECTION 4: Quick Summary
            สรุปสั้นๆ ในรูปแบบ icon + text
            แสดง 3 ข้อมูลหลัก: ฝน, ลม, ความร้อน
            ใช้สีเขียว/แดงเพื่อบอกว่าปลอดภัยหรือไม่
        ───────────────────────────────────── */}
        <View className="mx-5 mt-4">
          <Text className="text-xl font-bold text-green-900 mb-3">
            📊 สรุปสภาพอากาศ
          </Text>

          {/* โอกาสฝนตก */}
          <View className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-green-100">
            <View className="w-12 h-12 rounded-full bg-blue-100 items-center justify-center">
              <Droplets size={26} color="#2563EB" strokeWidth={2} />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-base text-gray-500">โอกาสฝนตก</Text>
              <Text className="text-xl font-bold text-gray-900">
                {weather.summary.rainChance}% — {weather.summary.rainLabel}
              </Text>
            </View>
          </View>

          {/* สภาพลม */}
          <View className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-green-100">
            <View
              className={`w-12 h-12 rounded-full items-center justify-center ${
                weather.summary.windSafe ? 'bg-green-100' : 'bg-red-100'
              }`}
            >
              <Wind
                size={26}
                color={weather.summary.windSafe ? '#16A34A' : '#DC2626'}
                strokeWidth={2}
              />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-base text-gray-500">สภาพลม</Text>
              <Text
                className={`text-xl font-bold ${
                  weather.summary.windSafe ? 'text-green-700' : 'text-red-700'
                }`}
              >
                {weather.summary.windCondition}
              </Text>
            </View>
          </View>

          {/* ระดับความร้อน */}
          <View className="bg-white rounded-2xl p-4 mb-3 flex-row items-center border border-green-100">
            <View
              className={`w-12 h-12 rounded-full items-center justify-center ${
                weather.summary.heatSeverity === 'normal'
                  ? 'bg-green-100'
                  : weather.summary.heatSeverity === 'high'
                  ? 'bg-orange-100'
                  : 'bg-red-100'
              }`}
            >
              <Thermometer
                size={26}
                color={
                  weather.summary.heatSeverity === 'normal'
                    ? '#16A34A'
                    : weather.summary.heatSeverity === 'high'
                    ? '#EA580C'
                    : '#DC2626'
                }
                strokeWidth={2}
              />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-base text-gray-500">ระดับความร้อน</Text>
              <Text
                className={`text-xl font-bold ${
                  weather.summary.heatSeverity === 'normal'
                    ? 'text-green-700'
                    : weather.summary.heatSeverity === 'high'
                    ? 'text-orange-700'
                    : 'text-red-700'
                }`}
              >
                {weather.summary.heatLevel}
              </Text>
            </View>
          </View>
        </View>

        {/* ─────────────────────────────────────
            SECTION 5: Primary Action Buttons
            ปุ่มใหญ่ ≥ 48px สูง
            มีไอคอน + ข้อความเสมอ
            หลีกเลี่ยง gesture ซ่อน
        ───────────────────────────────────── */}
        <View className="mx-5 mt-4">
          {/* ปุ่ม: ดูพยากรณ์ 3 วัน */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-green-700 rounded-2xl py-4 px-5 flex-row items-center justify-between mb-3"
            // UX: ใช้ activeOpacity ให้รู้สึกว่ากดได้จริง
          >
            <View className="flex-row items-center">
              <CalendarDays size={26} color="#FFFFFF" strokeWidth={2} />
              <Text className="text-xl font-bold text-white ml-3">
                ดูพยากรณ์ 3 วัน
              </Text>
            </View>
            <ChevronRight size={24} color="#FFFFFF" strokeWidth={2.5} />
          </TouchableOpacity>

          {/* ปุ่ม: เปลี่ยนพื้นที่ */}
          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-white border-2 border-green-700 rounded-2xl py-4 px-5 flex-row items-center justify-between"
          >
            <View className="flex-row items-center">
              <Navigation size={26} color="#15803D" strokeWidth={2} />
              <Text className="text-xl font-bold text-green-700 ml-3">
                เปลี่ยนพื้นที่
              </Text>
            </View>
            <ChevronRight size={24} color="#15803D" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
