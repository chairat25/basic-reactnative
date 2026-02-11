import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sprout, Mail, Lock, LogIn, ArrowRight, CheckCircle2 } from 'lucide-react-native';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'default' | 'line' | 'sso' | null>(null);

  const handleLogin = (method: 'default' | 'line' | 'sso') => {
    setIsLoading(true);
    setLoginMethod(method);

    // Mock API Call
    setTimeout(() => {
      setIsLoading(false);
      setLoginMethod(null);
      
      if (method === 'default' && (email.trim() === '' || password.trim() === '')) {
         Alert.alert('เข้าสู่ระบบไม่สำเร็จ', 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
         return;
      }

      onLoginSuccess();
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-6 justify-center">
            
            {/* ─── HEADER SECTION ─── */}
            <View className="items-center mb-10">
              <View className="w-20 h-20 bg-green-600 rounded-3xl items-center justify-center shadow-lg mb-4 transform rotate-3">
                <Sprout size={48} color="#FFFFFF" />
              </View>
              <Text className="text-3xl font-extrabold text-green-900 tracking-wide">Smart Farm</Text>
              <Text className="text-gray-500 mt-2 text-base">เกษตรอัจฉริยะ เพื่อชีวิตที่ยั่งยืน</Text>
            </View>

            {/* ─── FORM SECTION ─── */}
            <View className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
              
              {/* Username/Email Input */}
              <View>
                <Text className="text-gray-600 font-medium mb-2 ml-1">ชื่อผู้ใช้ / อีเมล</Text>
                <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-green-500 transition-colors">
                  <Mail size={20} color="#9CA3AF" />
                  <TextInput 
                    className="flex-1 ml-3 text-base text-gray-800"
                    placeholder="example@farm.com"
                    placeholderTextColor="#D1D5DB"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View>
                <Text className="text-gray-600 font-medium mb-2 ml-1">รหัสผ่าน</Text>
                <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus:border-green-500 transition-colors">
                  <Lock size={20} color="#9CA3AF" />
                  <TextInput 
                    className="flex-1 ml-3 text-base text-gray-800"
                    placeholder="••••••••"
                    placeholderTextColor="#D1D5DB"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity className="items-end">
                <Text className="text-green-600 font-medium">ลืมรหัสผ่าน?</Text>
              </TouchableOpacity>

              {/* Main Login Button */}
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={() => handleLogin('default')}
                disabled={isLoading}
                className="bg-green-600 rounded-xl py-4 flex-row items-center justify-center shadow-lg shadow-green-200 mt-2"
              >
                {isLoading && loginMethod === 'default' ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <>
                    <Text className="text-white text-lg font-bold mr-2">เข้าสู่ระบบ</Text>
                    <ArrowRight size={20} color="white" strokeWidth={2.5} />
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* ─── DIVIDER ─── */}
            <View className="flex-row items-center my-8">
              <View className="flex-1 h-[1px] bg-gray-200" />
              <Text className="mx-4 text-gray-400">หรือเข้าสู่ระบบด้วย</Text>
              <View className="flex-1 h-[1px] bg-gray-200" />
            </View>

            {/* ─── SOCIAL LOGIN ─── */}
            <View className="space-y-3">
              {/* LINE Login (Mock) */}
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={() => handleLogin('line')}
                disabled={isLoading}
                className="bg-[#06C755] rounded-xl py-3.5 flex-row items-center justify-center relative overflow-hidden"
              >
                {/* Mock LINE Icon */}
                <View className="absolute left-4 bg-white/20 p-1 rounded-full">
                   <CheckCircle2 size={20} color="white" /> 
                </View>
                {isLoading && loginMethod === 'line' ? (
                   <ActivityIndicator color="white" />
                ) : (
                   <Text className="text-white text-base font-bold">เข้าสู่ระบบด้วย LINE</Text>
                )}
              </TouchableOpacity>

              {/* SSO / Enterprise Login */}
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={() => handleLogin('sso')}
                disabled={isLoading}
                className="bg-gray-100 border border-gray-200 rounded-xl py-3.5 flex-row items-center justify-center"
              >
                 {isLoading && loginMethod === 'sso' ? (
                   <ActivityIndicator color="#374151" />
                 ) : (
                   <Text className="text-gray-700 text-base font-semibold">SSO สำหรับองค์กร</Text>
                 )}
              </TouchableOpacity>
            </View>

            {/* ─── FOOTER ─── */}
            <View className="mt-10 items-center pb-8">
              <Text className="text-gray-400 text-sm">ยังไม่มีบัญชีใช่ไหม?</Text>
              <TouchableOpacity className="mt-2">
                <Text className="text-green-700 font-bold text-base">สมัครสมาชิกใหม่</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
