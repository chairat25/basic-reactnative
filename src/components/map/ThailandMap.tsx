import React, { useState, useRef, useMemo } from 'react';
import { View, TouchableOpacity, Text, PanResponder, Animated, Dimensions } from 'react-native';
import Svg, { Path, G, Text as SvgText, Circle, Defs, LinearGradient, Stop, Pattern, Rect } from 'react-native-svg';
import { RegionWeather, ProvinceWeather } from '../../hooks/useWeatherSimulation';
import { Plus, Minus, Map as MapIcon, CloudRain, Thermometer } from 'lucide-react-native';

interface ThailandMapProps {
  regionData: RegionWeather[];
  provinceData: ProvinceWeather[];
  onRegionPress: (region: RegionWeather) => void;
  onProvincePress: (province: ProvinceWeather) => void;
  mode: 'temperature' | 'rain';
}

export default function ThailandMap({ regionData, provinceData, onRegionPress, onProvincePress, mode }: ThailandMapProps) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  
  // Pan Responder for Dragging
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        setPan(prev => ({
            x: prev.x + gestureState.dx / scale, 
            y: prev.y + gestureState.dy / scale
        }));
      },
      onPanResponderRelease: () => {}
    })
  ).current;

  // Manual Zoom Controls
  const handleZoomIn = () => setScale(s => Math.min(s * 1.5, 6)); // Increased zoom depth
  const handleZoomOut = () => setScale(s => Math.max(s / 1.5, 0.8));
  const handleReset = () => { setScale(1); setPan({ x: 0, y: 0 }); };

  const getProvinceFill = (p: ProvinceWeather) => {
      if (mode === 'temperature') {
          // Heat Gradient
          if (p.temperature >= 40) return '#7F1D1D'; // Extreme
          if (p.temperature >= 38) return '#B91C1C';
          if (p.temperature >= 35) return '#EF4444';
          if (p.temperature >= 32) return '#F97316';
          if (p.temperature >= 28) return '#EAB308';
          if (p.temperature >= 25) return '#22C55E';
          return '#3B82F6'; // Cold
      } else {
          // Rain Gradient
          if (p.rainfallProbability >= 80) return '#4C1D95'; // Heavy
          if (p.rainfallProbability >= 60) return '#6D28D9';
          if (p.rainfallProbability >= 40) return '#7C3AED';
          if (p.rainfallProbability >= 20) return '#8B5CF6';
          return '#E5E7EB'; // Dry
      }
  };

  return (
    <View className="flex-1 items-center justify-center bg-blue-100 rounded-3xl overflow-hidden m-2 border-4 border-white shadow-lg relative">
      
      {/* Ocean Pattern Background */}
      <View className="absolute inset-0 bg-blue-50 opacity-40" />

      {/* Map Surface */}
      <View 
        {...panResponder.panHandlers}
        style={{ 
            width: '100%', 
            height: '100%', 
            transform: [
                { scale: scale },
                { translateX: pan.x },
                { translateY: pan.y }
            ]
        }}
      >
        <Svg height="100%" width="100%" viewBox="0 0 600 1000" preserveAspectRatio="xMidYMid slice">
           <Defs>
            {/* Can add patterns here later */}
          </Defs>

          {/* RENDER 77 PROVINCES */}
          {provinceData.map((province) => {
            if (!province.path) return null; // Skip if no path (shouldn't happen with our data)

            const fillColor = getProvinceFill(province);

            return (
              <G key={province.provinceId} onPress={() => onProvincePress(province)}>
                <Path
                  d={province.path}
                  fill={fillColor}
                  fillOpacity={0.85} 
                  stroke="#FFFFFF"
                  strokeWidth={1 / scale}
                  strokeLinejoin="round"
                />
              </G>
            );
          })}

          {/* MAJOR HIGHWAYS LAYER (Overlay on top of provinces) */}
          <G opacity={0.5} pointerEvents="none">
             {/* Hwy 1 Phahonyothin */}
             <Path d="M255,382 L255,350 L240,360 L240,240 L210,190 L130,80" 
                fill="none" stroke="#FBBF24" strokeWidth={2 / scale} strokeLinecap="round" />
             {/* Hwy 2 Mittraphap */}
             <Path d="M260,350 L340,350 L340,320 L340,230 L350,150" 
                fill="none" stroke="#FBBF24" strokeWidth={2 / scale} strokeLinecap="round" />
             {/* Hwy 3 Sukhumvit */}
             <Path d="M265,395 L310,420 L350,440 L380,480" 
                fill="none" stroke="#FBBF24" strokeWidth={2 / scale} strokeLinecap="round" />
             {/* Hwy 4 Phetkasem */}
             <Path d="M245,390 L220,370 L190,380 L180,500 L170,580 L140,650 L230,760" 
                fill="none" stroke="#FBBF24" strokeWidth={2 / scale} strokeLinecap="round" />
          </G>

          {/* Render Province Labels (Only major/zoomed ones) */}
          {provinceData.map((province) => {
             // Only show label if we have center coordinates
             if (!province.centerX || !province.centerY) return null;
             
             // Dynamic visibility based on zoom level and "importance" (mock importance by ID or manual list)
             // Show basics always? No, too cluttered.
             // Show only labels for big zoom, or if it's a major province.
             const isMajor = [1, 45, 17, 7, 68, 14, 25, 51].includes(province.provinceId); // ChiangMai, BKK, KhonKaen, etc
             const showLabel = isMajor || scale > 2.5;

             if (!showLabel) return null;

             const isCapital = province.provinceId === 45; // Bangkok
             const fontSize = isCapital ? 14 : 9;

             return (
                 <G key={`label-${province.provinceId}`} pointerEvents="none">
                      {/* Optional little dot center */}
                      {isMajor && (
                          <Circle cx={province.centerX} cy={province.centerY} r={2/scale} fill="#333" />
                      )}

                     <SvgText
                        x={province.centerX} 
                        y={province.centerY + (isMajor ? (isCapital ? 0 : 5) : 3)/scale} // Adjust offset
                        fontSize={fontSize/scale}
                        fill="#1F2937"
                        textAnchor="middle"
                        fontWeight={isCapital ? "900" : "bold"}
                        stroke="#FFFFFF"
                        strokeWidth={2/scale}
                        opacity={0.9}
                     >
                         {province.provinceName}
                     </SvgText>
                     <SvgText
                        x={province.centerX} 
                        y={province.centerY + (isMajor ? (isCapital ? 0 : 5) : 3)/scale} 
                        fontSize={fontSize/scale}
                        fill="#1F2937"
                        textAnchor="middle"
                        fontWeight={isCapital ? "900" : "bold"}
                     >
                         {province.provinceName}
                     </SvgText>
                 </G>
             )
          })}
        </Svg>
      </View>

      {/* Floating Controls */}
      <View className="absolute bottom-6 right-6 flex-col gap-3">
         <TouchableOpacity 
            onPress={handleZoomIn}
            className="bg-white/90 p-3 rounded-full shadow-lg border border-gray-100"
         >
             <Plus size={24} color="#374151" />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={handleZoomOut}
            className="bg-white/90 p-3 rounded-full shadow-lg border border-gray-100"
         >
             <Minus size={24} color="#374151" />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={handleReset}
            className="bg-white/90 p-3 rounded-full shadow-lg border border-gray-100"
         >
             <MapIcon size={24} color="#374151" />
         </TouchableOpacity>
      </View>

    </View>
  );
}
