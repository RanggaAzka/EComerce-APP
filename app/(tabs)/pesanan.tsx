import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StatusBar,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PesananScreen() {
  const [pesanan, setPesanan] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const BASE_URL = 'http://172.16.0.126:8000/api';
  const STORAGE_URL = 'http://172.16.0.126:8000/storage';

  const getPesanan = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('token');

      const response = await fetch(`${BASE_URL}/pesanan`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Error', data.message || 'Gagal memuat pesanan');
        return;
      }

      setPesanan(data);

    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getPesanan();
    }, [])
  );

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#F8FAFC',
      }}
    >
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingTop: 10,
          paddingBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 34,
            fontWeight: '800',
            color: '#0F172A',
          }}
        >
          Pesanan Saya
        </Text>

        <Text
          style={{
            color: '#64748B',
            marginTop: 8,
            fontSize: 15,
          }}
        >
          Lihat semua produk yang sudah kamu checkout.
        </Text>
      </View>

      {loading ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#111827" />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 120,
          }}
        >
          {pesanan.length === 0 ? (
            <View
              style={{
                marginTop: 80,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: '#0F172A',
                }}
              >
                Belum ada pesanan
              </Text>

              <Text
                style={{
                  marginTop: 8,
                  color: '#64748B',
                  textAlign: 'center',
                  lineHeight: 22,
                }}
              >
                Produk yang kamu checkout akan muncul di sini.
              </Text>
            </View>
          ) : (
            pesanan.map((item) => (
              <View
                key={item.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 28,
                  marginBottom: 22,
                  overflow: 'hidden',

                  shadowColor: '#000',
                  shadowOffset: {
                    width: 0,
                    height: 10,
                  },
                  shadowOpacity: 0.05,
                  shadowRadius: 20,

                  elevation: 4,
                }}
              >
                {/* IMAGE */}
                <Image
                  source={{
                    uri: `${STORAGE_URL}/${item.product?.gambar}`,
                  }}
                  resizeMode="cover"
                  style={{
                    width: '100%',
                    height: 220,
                    backgroundColor: '#E2E8F0',
                  }}
                />

                {/* BODY */}
                <View
                  style={{
                    padding: 20,
                  }}
                >
                  {/* NAMA */}
                  <Text
                    style={{
                      fontSize: 22,
                      fontWeight: '700',
                      color: '#0F172A',
                    }}
                  >
                    {item.product?.nama_barang}
                  </Text>

                  {/* DESKRIPSI */}
                  <Text
                    numberOfLines={2}
                    style={{
                      marginTop: 10,
                      color: '#64748B',
                      lineHeight: 22,
                      fontSize: 14,
                    }}
                  >
                    {item.product?.deskripsi}
                  </Text>

                  {/* INFO */}
                  <View
                    style={{
                      marginTop: 20,
                      backgroundColor: '#F8FAFC',
                      borderRadius: 20,
                      padding: 16,
                    }}
                  >
                    {/* JUMLAH */}
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: '#64748B',
                          fontSize: 14,
                        }}
                      >
                        Jumlah
                      </Text>

                      <Text
                        style={{
                          fontWeight: '700',
                          color: '#0F172A',
                        }}
                      >
                        {item.jumlah}
                      </Text>
                    </View>

                    {/* PEMBAYARAN */}
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: '#64748B',
                          fontSize: 14,
                        }}
                      >
                        Pembayaran
                      </Text>

                      <Text
                        style={{
                          fontWeight: '700',
                          color: '#0F172A',
                          textTransform: 'uppercase',
                        }}
                      >
                        {item.jenis_pembayaran}
                      </Text>
                    </View>

                    {/* TOTAL */}
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}
                    >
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
                          fontWeight: '800',
                          color: '#111827',
                          fontSize: 18,
                        }}
                      >
                        Rp{' '}
                        {Number(item.total_harga).toLocaleString(
                          'id-ID'
                        )}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}