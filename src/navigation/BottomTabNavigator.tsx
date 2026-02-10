import React from 'react';
import { View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { menuItems } from '../config/menu';

const Tab = createBottomTabNavigator();

// ──────────────────────────────────────────────
// Bottom Tab Navigator
// ──────────────────────────────────────────────
// UX Decisions:
// 1. tabBarStyle — ความสูง 72px+ เพื่อให้ปุ่มใหญ่กดง่าย
//    เหมาะสำหรับเกษตรกรที่อาจมีนิ้วใหญ่หรือมีความชำนาญ
//    ทางเทคโนโลยีน้อย
// 2. สีเขียวเข้ม (#15803D) สำหรับแท็บที่กำลังใช้งาน
//    สร้างความรู้สึกถึงธรรมชาติและการเกษตร
// 3. สีเทาอ่อน (#9CA3AF) สำหรับแท็บที่ไม่ได้ใช้งาน
//    contrast สูงพอให้อ่านง่ายแต่ไม่แย่งความสนใจ
// 4. ไอคอนขนาด 28px + ข้อความ 14px เพื่อความชัดเจน
// 5. มุมโค้งด้านบน + เงาเบาๆ สร้างความรู้สึก modern
//    แต่ไม่ซับซ้อนจนเกินไป
// 6. headerShown: false — ตัดส่วนหัวออกเพราะแต่ละ screen
//    มี header ของตัวเองแล้ว
// ──────────────────────────────────────────────

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#15803D',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 88 : 72,
          paddingBottom: Platform.OS === 'ios' ? 24 : 10,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderTopWidth: 0,
          ...Platform.select({
            ios: {
              shadowColor: '#000000',
              shadowOffset: { width: 0, height: -3 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
            },
            android: {
              elevation: 12,
            },
          }),
        },

        // ─── Label Style ───
        // ขนาดตัวอักษร 14px — อ่านง่ายสำหรับผู้สูงอายุ
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          marginTop: 2,
        },

        // ─── General ───
        // ซ่อน header เพราะแต่ละ screen มี header เอง
        headerShown: false,
        // แสดง label เสมอ — ไม่พึ่งพาสีอย่างเดียว
        tabBarShowLabel: true,
      }}
    >
      {menuItems.map((item) => (
        <Tab.Screen
          key={item.name}
          name={item.name}
          component={item.component}
          options={{
            tabBarLabel: item.label,
            tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => {
              const IconComponent = item.icon;
              return (
                <View
                  // UX: เมื่อ tab active จะมีพื้นหลังสีเขียวอ่อน
                  // เป็น indicator เพิ่มเติมนอกเหนือจากสี
                  // ช่วยให้ผู้ใช้ที่มีปัญหาด้านการมองเห็นสี
                  // สามารถแยกแยะ active tab ได้
                  className={`items-center justify-center rounded-xl px-4 py-1.5 ${
                    focused ? 'bg-green-100' : ''
                  }`}
                >
                  <IconComponent
                    color={color}
                    // ไอคอนขนาด 28px — ใหญ่พอให้เห็นชัด
                    size={28}
                    // เส้นหนาขึ้นเล็กน้อยเมื่อ active
                    strokeWidth={focused ? 2.5 : 2}
                  />
                </View>
              );
            },
            // พื้นที่กดขั้นต่ำ 56px — เกินมาตรฐาน 44px
            // เพื่อให้กดง่าย ลดการกดพลาด
            tabBarItemStyle: {
              paddingVertical: 4,
              minHeight: 56,
            },
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
