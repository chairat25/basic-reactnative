import HomeScreen from '../screens/HomeScreen';
import ForecastScreen from '../screens/ForecastScreen';
import AlertsScreen from '../screens/AlertsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { House, CalendarDays, Bell, Settings } from 'lucide-react-native';

export type MenuItem = {
  name: string;
  component: React.ComponentType<any>;
  label: string;
  icon: any; // LucideIcon type
};

// ──────────────────────────────────────────────
// 4 แท็บหลัก — จำกัดไว้ไม่เกิน 4-5 รายการ
// เรียงตามความถี่ในการใช้งาน
// ──────────────────────────────────────────────
export const menuItems: MenuItem[] = [
  {
    name: 'Home',
    component: HomeScreen,
    label: 'วันนี้',
    icon: House,
  },
  {
    name: 'Forecast',
    component: ForecastScreen,
    label: 'พยากรณ์',
    icon: CalendarDays,
  },
  {
    name: 'Alerts',
    component: AlertsScreen,
    label: 'แจ้งเตือน',
    icon: Bell,
  },
  {
    name: 'Settings',
    component: SettingsScreen,
    label: 'ตั้งค่า',
    icon: Settings,
  },
];
