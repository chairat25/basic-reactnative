import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { House, User, Settings } from 'lucide-react-native';

export type MenuItem = {
    name: string;
    component: React.ComponentType<any>;
    label: string;
    icon: any; // LucideIcon type roughly
};

export const menuItems: MenuItem[] = [
    {
        name: 'Home',
        component: HomeScreen,
        label: 'หน้าหลัก',
        icon: House,
    },
    {
        name: 'Profile',
        component: ProfileScreen,
        label: 'โปรไฟล์',
        icon: User,
    },
    {
        name: 'Settings',
        component: SettingsScreen,
        label: 'ตั้งค่า',
        icon: Settings,
    },
];
