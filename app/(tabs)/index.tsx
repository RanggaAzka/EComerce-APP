import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const BASE_URL = 'http://172.16.0.126:8000/api';
  const STORAGE_URL = 'http://172.16.0.126:8000/storage';

  const getProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${BASE_URL}/products`);
      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getProducts();
    }, [])
  );

  return (
    <LinearGradient
      colors={['#F8FAFC', '#F1F5F9']}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View
        style={{
          paddingTop: 65,
          paddingHorizontal: 24,
          paddingBottom: 30,
        }}
      >
        <Text
          style={{
            fontSize: 34,
            fontWeight: '800',
            color: '#0F172A',
            letterSpacing: -1,
          }}
        >
          Discover
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: '#64748B',
            marginTop: 6,
            lineHeight: 24,
          }}
        >
          Temukan produk terbaik dengan tampilan modern dan clean.
        </Text>
      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 120,
        }}
      >
        {loading ? (
          <View
            style={{
              marginTop: 80,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ActivityIndicator size="large" color="#111827" />
          </View>
        ) : (
          products.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.88}
              onPress={() => router.push(`/detail/${item.id}`)}
              style={{
                marginBottom: 24,
              }}
            >
              {/* CARD */}
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 30,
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
                <View
                  style={{
                    position: 'relative',
                  }}
                >
                  <Image
                    source={{
                      uri: `${STORAGE_URL}/${item.gambar}`,
                    }}
                    resizeMode="cover"
                    style={{
                      width: '100%',
                      height: 240,
                      backgroundColor: '#E2E8F0',
                    }}
                  />

                  {/* STOCK BADGE */}
                  <View
                    style={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      paddingHorizontal: 14,
                      paddingVertical: 8,
                      borderRadius: 999,
                    }}
                  >
                    <Text
                      style={{
                        color: '#0F172A',
                        fontWeight: '700',
                        fontSize: 13,
                      }}
                    >
                      Stok {item.stok}
                    </Text>
                  </View>
                </View>

                {/* BODY */}
                <View
                  style={{
                    padding: 20,
                  }}
                >
                  {/* TITLE */}
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 22,
                      fontWeight: '700',
                      color: '#0F172A',
                    }}
                  >
                    {item.nama_barang}
                  </Text>

                  {/* DESCRIPTION */}
                  <Text
                    numberOfLines={2}
                    style={{
                      marginTop: 10,
                      color: '#64748B',
                      fontSize: 14,
                      lineHeight: 22,
                    }}
                  >
                    {item.deskripsi}
                  </Text>

                  {/* FOOTER */}
                  <View
                    style={{
                      marginTop: 22,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    {/* PRICE */}
                    <View>
                      <Text
                        style={{
                          fontSize: 14,
                          color: '#94A3B8',
                          marginBottom: 4,
                        }}
                      >
                        Harga
                      </Text>

                      <Text
                        style={{
                          fontSize: 24,
                          fontWeight: '800',
                          color: '#111827',
                        }}
                      >
                        Rp{' '}
                        {Number(item.harga).toLocaleString(
                          'id-ID'
                        )}
                      </Text>
                    </View>

                    {/* BUTTON */}
                    <View
                      style={{
                        backgroundColor: '#111827',
                        paddingHorizontal: 18,
                        paddingVertical: 12,
                        borderRadius: 18,
                      }}
                    >
                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontWeight: '700',
                          fontSize: 14,
                        }}
                      >
                        Lihat Detail
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </LinearGradient>
  );
}