// ============================================================
// APT Hotel - Room Service / Bar Screen
// Ajoute konsòmasyon nan yon chanm
// ============================================================

import React, { useState, useMemo } from 'react';
import { FlatList, TouchableOpacity, Alert } from 'react-native';
import { YStack, XStack, Text, Card, ScrollView, Button, Input } from 'tamagui';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useHotel } from '../../src/contexts/HotelContext';
import { formatHTG, type HotelProduct } from '../../src/data/mockData';

type CartItem = {
  product: HotelProduct;
  quantity: number;
};

const CATEGORIES = ['tout', 'bwason', 'byè', 'likè', 'manje', 'snack'] as const;
const CATEGORY_LABELS: Record<string, { label: string; ionicon: string }> = {
  tout: { label: 'Tout', ionicon: 'list' },
  bwason: { label: 'Bwason', ionicon: 'water' },
  byè: { label: 'Byè', ionicon: 'beer-outline' },
  likè: { label: 'Likè', ionicon: 'wine-outline' },
  manje: { label: 'Manje', ionicon: 'restaurant-outline' },
  snack: { label: 'Snack', ionicon: 'fast-food-outline' },
};

export default function RoomServiceScreen() {
  const router = useRouter();
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const { rooms, products, getReservationForRoom, addConsumption } = useHotel();

  const room = rooms.find(r => r.id === roomId);
  const reservation = room ? getReservationForRoom(room.id) : null;

  const [filterCategory, setFilterCategory] = useState<string>('tout');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = products;
    if (filterCategory !== 'tout') {
      result = result.filter(p => p.category === filterCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q));
    }
    return result;
  }, [products, filterCategory, searchQuery]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addToCart = (product: HotelProduct) => {
    setCart(prev => {
      const existing = prev.find(c => c.product.id === product.id);
      if (existing) {
        return prev.map(c =>
          c.product.id === product.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(c => c.product.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(c =>
          c.product.id === productId
            ? { ...c, quantity: c.quantity - 1 }
            : c
        );
      }
      return prev.filter(c => c.product.id !== productId);
    });
  };

  const getCartQty = (productId: string) => {
    return cart.find(c => c.product.id === productId)?.quantity || 0;
  };

  const handleConfirm = () => {
    if (!reservation || cart.length === 0) return;

    const items = cart.map(c => `${c.quantity}x ${c.product.name}`).join('\n');
    Alert.alert(
      'Konfime Konsòmasyon',
      `Chanm ${room?.roomNumber}\n\n${items}\n\nTotal: ${formatHTG(cartTotal)}`,
      [
        { text: 'Anile', style: 'cancel' },
        {
          text: 'Konfime',
          onPress: () => {
            cart.forEach(c => {
              addConsumption(reservation.id, {
                name: c.product.name,
                quantity: c.quantity,
                unitPrice: c.product.price,
                category: c.product.category === 'byè' || c.product.category === 'likè' ? 'bar' :
                           c.product.category === 'manje' ? 'restaurant' : 'room_service',
              });
            });
            Alert.alert(
              'Konsòmasyon Ajoute!',
              `${cartCount} atik ajoute nan chanm ${room?.roomNumber}`,
              [{ text: 'OK', onPress: () => router.back() }]
            );
          },
        },
      ]
    );
  };

  if (!room || !reservation) {
    return (
      <YStack flex={1} backgroundColor="#0a0a1a" justifyContent="center" alignItems="center" padding="$4">
        <Ionicons name="close-circle" size={40} color="#e94560" />
        <Text color="#888" fontSize={14} textAlign="center" marginTop="$2">
          Chanm pako asiye oubyen pa gen rezèvasyon aktif
        </Text>
        <Button marginTop="$3" backgroundColor="#e94560" onPress={() => router.back()}>
          <Text color="white">Retounen</Text>
        </Button>
      </YStack>
    );
  }

  const renderProduct = ({ item: product }: { item: HotelProduct }) => {
    const qty = getCartQty(product.id);
    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        borderWidth={qty > 0 ? 2 : 1}
        borderColor={qty > 0 ? '#e94560' : '#333'}
        marginBottom="$2"
      >
        <XStack justifyContent="space-between" alignItems="center">
          <XStack alignItems="center" gap="$3" flex={1}>
            <YStack
              width={42}
              height={42}
              borderRadius={12}
              backgroundColor="#0f0f23"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize={22}>{product.icon}</Text>
            </YStack>
            <YStack flex={1}>
              <Text color="white" fontSize={13} fontWeight="600" numberOfLines={1}>{product.name}</Text>
              <Text color="#888" fontSize={10}>
                {CATEGORY_LABELS[product.category]?.label || product.category}
              </Text>
              <Text color="#e94560" fontSize={14} fontWeight="700">{formatHTG(product.price)}</Text>
            </YStack>
          </XStack>

          {/* Quantity controls */}
          <XStack alignItems="center" gap="$2">
            {qty > 0 && (
              <>
                <TouchableOpacity onPress={() => removeFromCart(product.id)}>
                  <YStack
                    width={30}
                    height={30}
                    borderRadius={15}
                    backgroundColor="#e9456022"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Ionicons name="remove" size={16} color="#e94560" />
                  </YStack>
                </TouchableOpacity>
                <Text color="white" fontSize={14} fontWeight="700" width={20} textAlign="center">{qty}</Text>
              </>
            )}
            <TouchableOpacity onPress={() => addToCart(product)}>
              <YStack
                width={30}
                height={30}
                borderRadius={15}
                backgroundColor={qty > 0 ? '#e94560' : '#e9456022'}
                alignItems="center"
                justifyContent="center"
              >
                <Ionicons name="add" size={16} color={qty > 0 ? 'white' : '#e94560'} />
              </YStack>
            </TouchableOpacity>
          </XStack>
        </XStack>
      </Card>
    );
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingHorizontal="$4" paddingTop="$2" paddingBottom="$3" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
          <TouchableOpacity onPress={() => router.back()}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={20} color="#e94560" />
              <Text color="#e94560" fontSize={13}>Retounen</Text>
            </XStack>
          </TouchableOpacity>
          <YStack alignItems="center">
            <Text color="white" fontSize={16} fontWeight="700">Room Service</Text>
            <Text color="#888" fontSize={11}>Chanm {room.roomNumber}</Text>
          </YStack>
          <YStack width={60} />
        </XStack>

        {/* Search */}
        <XStack backgroundColor="#0a0a1a" borderRadius="$2" borderWidth={1} borderColor="#333" alignItems="center" paddingHorizontal="$2">
          <Ionicons name="search" size={16} color="#555" />
          <Input
            flex={1}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Chèche pwodui..."
            backgroundColor="transparent"
            borderWidth={0}
            color="white"
            placeholderTextColor="#555"
            fontSize={13}
          />
        </XStack>
      </YStack>

      {/* ═══ KATEGORIZ ═══ */}
      <YStack paddingHorizontal="$4" paddingTop="$3">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <XStack gap="$2">
            {CATEGORIES.map(cat => {
              const conf = CATEGORY_LABELS[cat];
              const isActive = filterCategory === cat;
              return (
                <TouchableOpacity key={cat} onPress={() => setFilterCategory(cat)}>
                  <YStack
                    backgroundColor={isActive ? '#e9456022' : 'transparent'}
                    borderWidth={1}
                    borderColor={isActive ? '#e94560' : '#333'}
                    borderRadius="$2"
                    paddingHorizontal="$3"
                    paddingVertical={6}
                  >
                    <XStack alignItems="center" gap={4}>
                      <Ionicons name={conf.ionicon as any} size={13} color={isActive ? '#e94560' : '#666'} />
                      <Text color={isActive ? '#e94560' : '#666'} fontSize={11}>
                        {conf.label}
                      </Text>
                    </XStack>
                  </YStack>
                </TouchableOpacity>
              );
            })}
          </XStack>
        </ScrollView>
      </YStack>

      {/* ═══ LIS PWODUI ═══ */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <YStack alignItems="center" paddingVertical="$6">
            <Ionicons name="search" size={40} color="#555" />
            <Text color="#888" fontSize={14}>Pa gen pwodui ki koresponn</Text>
          </YStack>
        }
      />

      {/* ═══ CART BOTTOM BAR ═══ */}
      {cart.length > 0 && (
        <YStack backgroundColor="#1a1a2e" padding="$3" paddingHorizontal="$4" borderTopWidth={1} borderTopColor="#333">
          {/* Cart summary */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} marginBottom="$2">
            <XStack gap="$1">
              {cart.map(c => (
                <YStack key={c.product.id} backgroundColor="#0f0f23" borderRadius="$2" paddingHorizontal="$2" paddingVertical={3}>
                  <Text color="#ccc" fontSize={10}>{c.product.icon} {c.quantity}x {c.product.name.substring(0, 12)}</Text>
                </YStack>
              ))}
            </XStack>
          </ScrollView>

          <Button
            backgroundColor="#e94560"
            pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
            height={50}
            borderRadius="$4"
            onPress={handleConfirm}
          >
            <XStack alignItems="center" gap="$2">
              <Ionicons name="checkmark-circle" size={20} color="white" />
              <Text color="white" fontSize={14} fontWeight="700">
                Konfime {cartCount} atik — {formatHTG(cartTotal)}
              </Text>
            </XStack>
          </Button>
        </YStack>
      )}
    </YStack>
  );
}
