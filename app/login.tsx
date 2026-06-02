
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const BASE_URL = 'http://172.16.0.126:8000/api';

  const handleLogin = async () => {
  try {
    if (!email || !password) {
      Alert.alert('Error', 'Semua field wajib diisi');
      return;
    }

    setLoading(true);

    console.log('LOGIN KE:', `${BASE_URL}/login`);

    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    console.log('STATUS:', response.status);

    const text = await response.text();

    console.log('RESPONSE:', text);

    const data = JSON.parse(text);

    if (!response.ok) {
      Alert.alert('Error', data.message || 'Login gagal');
      return;
    }

    await AsyncStorage.setItem('token', data.token);

router.replace('/(tabs)');

  } catch (error: any) {
    console.log('LOGIN ERROR:', error);

    Alert.alert(
      'Error',
      error?.message || 'Network request failed'
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <LinearGradient
      colors={['#F8FAFC', '#E2E8F0']}
      style={{
        flex: 1,
      }}
    >
      <StatusBar barStyle="dark-content" />

      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          paddingHorizontal: 25,
        }}
      >
        {/* HEADER */}
        <View
          style={{
            marginBottom: 40,
          }}
        >
          <Text
            style={{
              fontSize: 38,
              fontWeight: '800',
              color: '#0F172A',
            }}
          >
            Welcome Back 👋
          </Text>

          <Text
            style={{
              marginTop: 10,
              color: '#64748B',
              fontSize: 16,
              lineHeight: 24,
            }}
          >
            Login untuk melanjutkan checkout dan melihat pesanan kamu.
          </Text>
        </View>

        {/* CARD */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 30,
            padding: 24,

            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 10,
            },
            shadowOpacity: 0.05,
            shadowRadius: 20,

            elevation: 5,
          }}
        >
          {/* EMAIL */}
          <View
            style={{
              marginBottom: 20,
            }}
          >
            <Text
              style={{
                marginBottom: 10,
                color: '#0F172A',
                fontWeight: '600',
                fontSize: 15,
              }}
            >
              Email
            </Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan email"
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#94A3B8"
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 18,
                paddingHorizontal: 18,
                paddingVertical: 16,
                fontSize: 16,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                color: '#0F172A',
              }}
            />
          </View>

          {/* PASSWORD */}
          <View>
            <Text
              style={{
                marginBottom: 10,
                color: '#0F172A',
                fontWeight: '600',
                fontSize: 15,
              }}
            >
              Password
            </Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Masukkan password"
              secureTextEntry
              placeholderTextColor="#94A3B8"
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 18,
                paddingHorizontal: 18,
                paddingVertical: 16,
                fontSize: 16,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                color: '#0F172A',
              }}
            />
          </View>

          {/* BUTTON */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleLogin}
            style={{
              backgroundColor: '#111827',
              paddingVertical: 18,
              borderRadius: 20,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 30,
            }}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: '700',
                }}
              >
                Login
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}