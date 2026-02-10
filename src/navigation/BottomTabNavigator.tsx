import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { menuItems } from '../config/menu';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: 'gray',
            }}
        >
            {menuItems.map((item) => (
                <Tab.Screen
                    key={item.name}
                    name={item.name}
                    component={item.component}
                    options={{
                        tabBarLabel: item.label,
                        tabBarIcon: ({ color, size }: { color: string; size: number }) => {
                            const IconComponent = item.icon;
                            return <IconComponent color={color} size={size} />;
                        },
                    }}
                />
            ))}
        </Tab.Navigator>
    );
}
