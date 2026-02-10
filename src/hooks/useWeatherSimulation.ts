import { useState, useEffect } from 'react';
import { THAI_PROVINCES } from '../data/provinces';

// API-Ready Data Structure
export type WeatherStatus = 'hot' | 'cold' | 'optimal' | 'rainy';

export interface ProvinceWeather {
  provinceId: number;
  provinceName: string;
  regionId: string;
  temperature: number;
  rainfallProbability: number;
  humidity: number;
  weatherStatus: WeatherStatus;
  advice: string;
  path?: string; // Optional path for rendering
  centerX?: number;
  centerY?: number;
}

export interface RegionWeather {
  id: string;
  name: string;
  temp: number;
  condition: string;
  rainChance: number;
  humidity: number;
  advice: string;
}

// Generate initial state for 77 provinces
const generateInitialProvinces = (): ProvinceWeather[] => {
  return THAI_PROVINCES.map(p => {
    // Base climate based on region
    let baseTemp = 30;
    let baseRain = 20;

    if (p.regionId === 'north') { baseTemp = 26; baseRain = 30; }
    else if (p.regionId === 'northeast') { baseTemp = 34; baseRain = 10; }
    else if (p.regionId === 'south') { baseTemp = 29; baseRain = 60; }
    
    // Randomize slightly
    const temp = Math.floor(baseTemp + (Math.random() * 6 - 3));
    const rain = Math.max(0, Math.min(100, Math.floor(baseRain + (Math.random() * 40 - 20))));
    
    // Status
    let status: WeatherStatus = 'optimal';
    if (rain > 60) status = 'rainy';
    else if (temp > 35) status = 'hot';
    else if (temp < 20) status = 'cold';

    return {
      provinceId: p.id,
      provinceName: p.nameTh,
      regionId: p.regionId,
      temperature: temp,
      rainfallProbability: rain,
      humidity: 60 + Math.floor(Math.random() * 30),
      weatherStatus: status,
      advice: getAdvice(status),
      path: p.path,
      centerX: p.centerX,
      centerY: p.centerY
    };
  });
};

const getAdvice = (status: WeatherStatus) => {
  switch(status) {
    case 'hot': return 'อากาศร้อนจัด ควรให้น้ำพืชอย่างเพียงพอ';
    case 'rainy': return 'ระวังน้ำท่วมขังในพื้นที่ต่ำ';
    case 'cold': return 'เตรียมพร้อมรับมืออากาศเย็น';
    default: return 'อากาศดี เหมาะแก่การเพาะปลูก';
  }
}

export function useWeatherSimulation() {
  const [provinces, setProvinces] = useState<ProvinceWeather[]>(generateInitialProvinces());

  useEffect(() => {
    const updateWeather = () => {
       setProvinces(current => current.map(p => {
         const tempChange = (Math.random() - 0.5) * 1.5; 
         let newTemp = parseFloat((p.temperature + tempChange).toFixed(1));
         newTemp = Math.max(15, Math.min(42, newTemp));

         const rainChange = Math.floor((Math.random() - 0.5) * 10);
         let newRain = Math.max(0, Math.min(100, p.rainfallProbability + rainChange));

         let newStatus: WeatherStatus = 'optimal';
         if (newRain > 60) newStatus = 'rainy';
         else if (newTemp > 35) newStatus = 'hot';
         else if (newTemp < 20) newStatus = 'cold';
          
         return {
           ...p,
           temperature: newTemp,
           rainfallProbability: newRain,
           weatherStatus: newStatus,
           advice: getAdvice(newStatus),
         };
       }));
       
       const nextInterval = Math.floor(Math.random() * 5000) + 5000;
       timeoutId = setTimeout(updateWeather, nextInterval);
    };

    let timeoutId = setTimeout(updateWeather, 5000);

    return () => clearTimeout(timeoutId);
  }, []);

  // Helper to get aggregated region data (kept for backward compatibility if needed)
  const getRegionAggregates = () => {
     const regionMap: Record<string, any> = {};

     provinces.forEach(p => {
        if (!regionMap[p.regionId]) {
           regionMap[p.regionId] = { ...p, count: 1 };
        } else {
           regionMap[p.regionId].temperature += p.temperature;
           regionMap[p.regionId].rainfallProbability += p.rainfallProbability;
           regionMap[p.regionId].count += 1;
        }
     });

     return Object.keys(regionMap).map(rid => {
        const d = regionMap[rid];
        const avgTemp = Math.round(d.temperature / d.count);
        const avgRain = Math.round(d.rainfallProbability / d.count);
        
        let status = 'optimal';
        if (avgRain > 60) status = 'rain'; 
        else if (avgTemp > 35) status = 'hot';
        else if (avgTemp < 20) status = 'cold';
        
        return {
           id: rid,
           name: getRegionName(rid),
           temp: avgTemp,
           condition: status,
           rainChance: avgRain,
           humidity: d.humidity, 
           advice: d.advice 
        };
     });
  };

  return { provinces, regions: getRegionAggregates() };
}

function getRegionName(id: string) {
  switch(id) {
    case 'north': return 'ภาคเหนือ';
    case 'northeast': return 'ภาคอีสาน';
    case 'central': return 'ภาคกลาง';
    case 'east': return 'ภาคตะวันออก';
    case 'west': return 'ภาคตะวันตก';
    case 'south': return 'ภาคใต้';
    default: return id;
  }
}
