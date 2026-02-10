import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RegionWeather, ProvinceWeather, useWeatherSimulation } from '../hooks/useWeatherSimulation';
import ThailandMap from '../components/map/ThailandMap';
import WeatherLegend from '../components/map/WeatherLegend';
import { X, Thermometer, CloudRain, Wind, Sprout, Layers } from 'lucide-react-native';

// Unified type for display in Modal
interface WeatherDisplayData {
  name: string;
  temp: number;
  rainChance: number;
  humidity: number;
  advice: string;
  type: 'ภูมิภาค (Region)' | 'จังหวัด (Province)';
}

export default function ForecastScreen() {
  const { regions, provinces } = useWeatherSimulation();
  const [selectedData, setSelectedData] = useState<WeatherDisplayData | null>(null);
  const [mapMode, setMapMode] = useState<'temperature' | 'rain'>('temperature');

  const handleRegionPress = (r: RegionWeather) => {
    setSelectedData({
      name: r.name,
      temp: r.temp,
      rainChance: r.rainChance,
      humidity: r.humidity,
      advice: r.advice,
      type: 'ภูมิภาค (Region)'
    });
  };

  const handleProvincePress = (p: ProvinceWeather) => {
    setSelectedData({
      name: p.provinceName,
      temp: p.temperature,
      rainChance: p.rainfallProbability,
      humidity: p.humidity,
      advice: p.advice,
      type: 'จังหวัด (Province)'
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-sky-100">
      {/* Header */}
      <View className="px-5 py-4 bg-white/90 shadow-sm z-10 flex-row justify-between items-center backdrop-blur-md">
        <View>
            <Text className="text-2xl font-bold text-teal-900">
            🇹🇭 ปริมาณน้ำฝน & อุณหภูมิ
            </Text>
            <Text className="text-xs text-teal-600 mt-1 font-medium">
            ข้อมูลสภาพอากาศเรียลไทม์ (จำลอง)
            </Text>
        </View>
        
        {/* Layer Toggle */}
        <View className="flex-row bg-gray-100 p-1 rounded-lg">
            <TouchableOpacity 
                onPress={() => {
                  console.log("Switched to Temperature");
                  setMapMode('temperature');
                }}
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className={`px-3 py-2 rounded-md flex-row items-center ${mapMode === 'temperature' ? 'bg-white shadow-sm' : ''}`}
            >
                <Thermometer size={16} color={mapMode === 'temperature' ? '#EA580C' : '#6B7280'} />
            </TouchableOpacity>
            <TouchableOpacity 
                onPress={() => {
                  console.log("Switched to Rain");
                  setMapMode('rain');
                }}
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className={`px-3 py-2 rounded-md flex-row items-center ${mapMode === 'rain' ? 'bg-white shadow-sm' : ''}`}
            >
                <CloudRain size={16} color={mapMode === 'rain' ? '#2563EB' : '#6B7280'} />
            </TouchableOpacity>
        </View>
      </View>

      {/* Map Container */}
      <View className="flex-1 relative overflow-hidden">
        <ThailandMap 
          regionData={regions}
          provinceData={provinces}
          onRegionPress={handleRegionPress} 
          onProvincePress={handleProvincePress}
          mode={mapMode}
        />
      </View>

      {/* Region Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={!!selectedData}
        onRequestClose={() => setSelectedData(null)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl p-6 pb-10 shadow-2xl">
            
            {/* Modal Header */}
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <View className="flex-row items-center mb-1">
                    <View className={`px-2 py-0.5 rounded text-[10px] ${selectedData?.type.includes('Province') ? 'bg-purple-100' : 'bg-green-100'}`}>
                        <Text className={`text-[10px] ${selectedData?.type.includes('Province') ? 'text-purple-700' : 'text-green-700'}`}>
                            {selectedData?.type}
                        </Text>
                    </View>
                </View>
                <Text className="text-3xl font-bold text-gray-900">
                  {selectedData?.name}
                </Text>
              </View>
              <TouchableOpacity 
                onPress={() => setSelectedData(null)}
                className="bg-gray-100 p-2 rounded-full mt-1"
              >
                <X size={24} color="#374151" />
              </TouchableOpacity>
            </View>

            {/* Weather Stats Grid */}
            <View className="flex-row justify-between mb-6">
              <View className="bg-orange-50 p-4 rounded-2xl flex-1 mr-2 items-center border border-orange-100">
                <Thermometer size={24} color="#EA580C" />
                <Text className="text-3xl font-bold text-gray-800 mt-1">
                  {selectedData?.temp}°
                </Text>
                <Text className="text-xs text-gray-500">อุณหภูมิ</Text>
              </View>
              
              <View className="bg-blue-50 p-4 rounded-2xl flex-1 mx-2 items-center border border-blue-100">
                <CloudRain size={24} color="#2563EB" />
                <Text className="text-3xl font-bold text-gray-800 mt-1">
                  {selectedData?.rainChance}%
                </Text>
                <Text className="text-xs text-gray-500">โอกาสฝน</Text>
              </View>
              
              <View className="bg-teal-50 p-4 rounded-2xl flex-1 ml-2 items-center border border-teal-100">
                <Wind size={24} color="#0D9488" />
                <Text className="text-3xl font-bold text-gray-800 mt-1">
                  {selectedData?.humidity}%
                </Text>
                <Text className="text-xs text-gray-500">ความชื้น</Text>
              </View>
            </View>

            {/* Farming Advice Card */}
            <View className="bg-green-50/80 p-5 rounded-2xl border border-green-200/50">
              <View className="flex-row items-center mb-2">
                <Sprout size={20} color="#15803D" />
                <Text className="text-base font-bold text-green-800 ml-2">
                  คำแนะนำเกษตรกร
                </Text>
              </View>
              <Text className="text-green-800 text-lg leading-relaxed">
                {selectedData?.advice}
              </Text>
            </View>
            
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
