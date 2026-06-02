import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [jumlah, setJumlah] = useState('1');
  const [jenisPembayaran, setJenisPembayaran] = useState('cod');

  const BASE_URL = 'http://172.16.0.126:8000/api';
  const STORAGE_URL = 'http://172.16.0.126:8000/storage';

  const getDetail = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${BASE_URL}/products/${id}`);
      const data = await response.json();

      if (response.ok) {
        setProduct(data);
      } else {
        Alert.alert('Error', 'Produk gagal dimuat');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Koneksi server gagal');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    try {
      const token = await AsyncStorage.getItem('token');

      const response = await fetch(`${BASE_URL}/checkout/${id}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jumlah,
          jenis_pembayaran: jenisPembayaran,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Error', data.message || 'Checkout gagal');
        return;
      }

      Alert.alert('Success', 'Checkout berhasil');
      router.replace('/(tabs)');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Terjadi kesalahan');
    }
  };

  useEffect(() => {
    if (id) {
      getDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        <ActivityIndicator size="large" color="#111827" />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        <Text
          style={{
            fontSize: 16,
            color: '#64748B',
          }}
        >
          Produk tidak ditemukan
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#F8FAFC',
      }}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IMAGE */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 10,
          }}
        >
          <Image
            source={{
              uri: `${STORAGE_URL}/${product?.gambar}`,
            }}
            resizeMode="cover"
            style={{
              width: '100%',
              height: 320,
              borderRadius: 28,
              backgroundColor: '#E2E8F0',
            }}
          />
        </View>

        {/* CONTENT */}
        <View
          style={{
            padding: 20,
          }}
        >
          {/* TITLE + PRICE */}
          <View
            style={{
              marginTop: 10,
            }}
          >
            <Text
              style={{
                fontSize: 28,
                fontWeight: '700',
                color: '#0F172A',
                lineHeight: 36,
              }}
            >
              {product?.nama_barang}
            </Text>

            <Text
              style={{
                fontSize: 26,
                fontWeight: '800',
                color: '#111827',
                marginTop: 10,
              }}
            >
              Rp {Number(product?.harga).toLocaleString('id-ID')}
            </Text>

            <View
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#ECFDF5',
                paddingHorizontal: 14,
                paddingVertical: 7,
                borderRadius: 100,
                marginTop: 14,
              }}
            >
              <Text
                style={{
                  color: '#059669',
                  fontWeight: '600',
                  fontSize: 13,
                }}
              >
                Stok tersedia : {product?.stok}
              </Text>
            </View>
          </View>

          {/* DESCRIPTION */}
          <View
            style={{
              marginTop: 35,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              padding: 20,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#0F172A',
                marginBottom: 12,
              }}
            >
              Deskripsi
            </Text>

            <Text
              style={{
                color: '#64748B',
                lineHeight: 24,
                fontSize: 15,
              }}
            >
              {product?.deskripsi || 'Tidak ada deskripsi'}
            </Text>
          </View>

          {/* JUMLAH */}
          <View
            style={{
              marginTop: 30,
            }}
          >
            <Text
              style={{
                fontSize: 17,
                fontWeight: '700',
                color: '#0F172A',
                marginBottom: 12,
              }}
            >
              Jumlah Pesanan
            </Text>

            <TextInput
              value={jumlah}
              onChangeText={setJumlah}
              keyboardType="numeric"
              placeholder="Masukkan jumlah"
              placeholderTextColor="#94A3B8"
              style={{
                backgroundColor: '#FFFFFF',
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

          {/* PAYMENT */}
          <View
            style={{
              marginTop: 32,
            }}
          >
            <Text
              style={{
                fontSize: 17,
                fontWeight: '700',
                color: '#0F172A',
                marginBottom: 14,
              }}
            >
              Metode Pembayaran
            </Text>

            {/* COD */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setJenisPembayaran('cod')}
              style={{
                backgroundColor:
                  jenisPembayaran === 'cod' ? '#111827' : '#FFFFFF',

                borderRadius: 22,
                padding: 18,
                marginBottom: 14,
                borderWidth: 1,
                borderColor:
                  jenisPembayaran === 'cod'
                    ? '#111827'
                    : '#E2E8F0',
              }}
            >
              <Text
                style={{
                  color:
                    jenisPembayaran === 'cod'
                      ? '#FFFFFF'
                      : '#0F172A',
                  fontWeight: '700',
                  fontSize: 16,
                }}
              >
                💵 Cash On Delivery
              </Text>

              <Text
                style={{
                  color:
                    jenisPembayaran === 'cod'
                      ? '#CBD5E1'
                      : '#64748B',
                  marginTop: 5,
                  fontSize: 14,
                }}
              >
                Bayar langsung saat barang diterima
              </Text>
            </TouchableOpacity>

            {/* TRANSFER */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setJenisPembayaran('transfer')}
              style={{
                backgroundColor:
                  jenisPembayaran === 'transfer'
                    ? '#111827'
                    : '#FFFFFF',

                borderRadius: 22,
                padding: 18,
                borderWidth: 1,
                borderColor:
                  jenisPembayaran === 'transfer'
                    ? '#111827'
                    : '#E2E8F0',
              }}
            >
              <Text
                style={{
                  color:
                    jenisPembayaran === 'transfer'
                      ? '#FFFFFF'
                      : '#0F172A',
                  fontWeight: '700',
                  fontSize: 16,
                }}
              >
                🏦 Bank Transfer
              </Text>

              <Text
                style={{
                  color:
                    jenisPembayaran === 'transfer'
                      ? '#CBD5E1'
                      : '#64748B',
                  marginTop: 5,
                  fontSize: 14,
                }}
              >
                Transfer via bank atau e-wallet
              </Text>
            </TouchableOpacity>
          </View>

          {/* TOTAL */}
          <View
            style={{
              marginTop: 32,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              padding: 20,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View>
              <Text
                style={{
                  color: '#64748B',
                  fontSize: 14,
                }}
              >
                Total Harga
              </Text>

              <Text
                style={{
                  fontSize: 24,
                  fontWeight: '800',
                  color: '#111827',
                  marginTop: 4,
                }}
              >
                Rp{' '}
                {(
                  Number(product?.harga || 0) *
                  Number(jumlah || 1)
                ).toLocaleString('id-ID')}
              </Text>
            </View>
          </View>

          {/* BUTTON */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleCheckout}
            style={{
              backgroundColor: '#111827',
              paddingVertical: 18,
              borderRadius: 22,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 35,
              marginBottom: 50,

              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 10,
              },
              shadowOpacity: 0.08,
              shadowRadius: 20,
              elevation: 5,
            }}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 17,
                fontWeight: '700',
              }}
            >
              Checkout Sekarang
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}