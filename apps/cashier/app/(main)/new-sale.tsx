// ============================================================
// APT Cashier - New Sale Screen (Nouvo Vant)
// Rechèch/Eskanè pwodwi → Browse ak foto → Ajoute nan panye
// Ajiste kantite → Trete kòm peye
// ============================================================

import React, { useState, useMemo, useRef } from 'react';
import {
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { YStack, XStack, Text, Button, Card, Input, H4, Sheet } from 'tamagui';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../src/contexts/CartContext';
import { mockCashierProducts } from '../../src/data/mockData';
import type { CartItem as CartItemType } from '@apt/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PRODUCT_COLUMNS = 3;
const PRODUCT_GAP = 8;
const CARD_WIDTH = (SCREEN_WIDTH - 32 - PRODUCT_GAP * (PRODUCT_COLUMNS - 1)) / PRODUCT_COLUMNS;

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// ──────────────────────────────────────────────────
// Product Card Component
// ──────────────────────────────────────────────────
function ProductCard({
  product,
  onPress,
  cartQty,
}: {
  product: (typeof mockCashierProducts)[0];
  onPress: () => void;
  cartQty: number;
}) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card
        width={CARD_WIDTH}
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        overflow="hidden"
        borderWidth={cartQty > 0 ? 2 : 1}
        borderColor={cartQty > 0 ? '#e94560' : '#333'}
      >
        {/* Product Image/Emoji */}
        <YStack
          height={CARD_WIDTH * 0.7}
          backgroundColor="#0f0f23"
          alignItems="center"
          justifyContent="center"
        >
          <Text fontSize={36}>{product.imageUrl || ''}</Text>
          {!product.imageUrl && <Ionicons name="cube-outline" size={36} color="#555" />}
          {product.target === 'restaurant' && (
            <YStack
              position="absolute"
              top={4}
              left={4}
              backgroundColor="#9b59b622"
              paddingHorizontal={4}
              paddingVertical={1}
              borderRadius="$1"
            >
              <Text color="#9b59b6" fontSize={8} fontWeight="bold">RESTO</Text>
            </YStack>
          )}
          {cartQty > 0 && (
            <YStack
              position="absolute"
              top={4}
              right={4}
              backgroundColor="#e94560"
              width={22}
              height={22}
              borderRadius={11}
              alignItems="center"
              justifyContent="center"
            >
              <Text color="white" fontSize={11} fontWeight="bold">{cartQty}</Text>
            </YStack>
          )}
        </YStack>

        {/* Product Info */}
        <YStack padding="$2" gap={2}>
          <Text color="white" fontSize={11} fontWeight="600" numberOfLines={2}>
            {product.name}
          </Text>
          <Text color="#e94560" fontSize={12} fontWeight="bold">
            {(product.sellingPrice || 0).toLocaleString()} HTG
          </Text>
        </YStack>
      </Card>
    </TouchableOpacity>
  );
}

// ──────────────────────────────────────────────────
// Cart Item Row
// ──────────────────────────────────────────────────
function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  item: CartItemType;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}) {
  return (
    <XStack
      backgroundColor="#1a1a2e"
      padding="$3"
      borderRadius="$2"
      alignItems="center"
      justifyContent="space-between"
      borderWidth={1}
      borderColor="#222"
    >
      <XStack alignItems="center" gap="$2" flex={1}>
        <Text fontSize={20}>{item.imageUrl || '📦'}</Text>
        <YStack flex={1}>
          <Text color="white" fontSize={13} fontWeight="600" numberOfLines={1}>
            {item.name}
          </Text>
          <XStack alignItems="center" gap="$1">
            <Text color="#e94560" fontSize={12}>
              {item.unitPrice.toLocaleString()} HTG
            </Text>
            {item.target === 'restaurant' && (
              <Text color="#9b59b6" fontSize={9}> • RESTO</Text>
            )}
          </XStack>
        </YStack>
      </XStack>

      {/* Quantity Controls */}
      <XStack alignItems="center" gap="$2">
        <TouchableOpacity onPress={onDecrement}>
          <YStack
            width={28}
            height={28}
            borderRadius={14}
            backgroundColor="#333"
            alignItems="center"
            justifyContent="center"
          >
            <Ionicons name="remove" size={16} color="white" />
          </YStack>
        </TouchableOpacity>

        <Text color="white" fontSize={15} fontWeight="bold" width={24} textAlign="center">
          {item.quantity}
        </Text>

        <TouchableOpacity onPress={onIncrement}>
          <YStack
            width={28}
            height={28}
            borderRadius={14}
            backgroundColor="#e94560"
            alignItems="center"
            justifyContent="center"
          >
            <Ionicons name="add" size={16} color="white" />
          </YStack>
        </TouchableOpacity>

        <Text color="white" fontSize={13} fontWeight="bold" width={70} textAlign="right">
          {(item.unitPrice * item.quantity).toLocaleString()}
        </Text>

        <TouchableOpacity onPress={onRemove}>
          <Ionicons name="trash-outline" size={16} color="#e94560" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </XStack>
    </XStack>
  );
}

// ──────────────────────────────────────────────────
// Main New Sale Screen
// ──────────────────────────────────────────────────
export default function NewSaleScreen() {
  const router = useRouter();
  const {
    items: cartItems,
    subtotal,
    tax,
    total,
    itemCount,
    addItem,
    removeItem,
    increment,
    decrement,
    clearCart,
  } = useCart();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'bar' | 'restaurant'>('all');
  const [cartOpen, setCartOpen] = useState(false);

  // Quantity map pou rapid lookup
  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      map[item.productId] = item.quantity;
    });
    return map;
  }, [cartItems]);

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    let products = [...mockCashierProducts];

    // Category filter
    if (categoryFilter !== 'all') {
      products = products.filter((p) => p.target === categoryFilter);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.target.toLowerCase().includes(q)
      );
    }

    // Alphabetical
    products.sort((a, b) => a.name.localeCompare(b.name));
    return products;
  }, [searchQuery, categoryFilter]);

  const handleAddToCart = (product: (typeof mockCashierProducts)[0]) => {
    addItem(product);
  };

  const handleProcessReceipt = () => {
    if (cartItems.length === 0) return;

    const hasRestoItems = cartItems.some((item) => item.target === 'restaurant');

    Alert.alert(
      'Trete Resi',
      `Total: ${total.toLocaleString()} HTG\n${
        hasRestoItems ? 'Atik RESTO ap ale nan kizin.\n' : ''
      }\nKijan li peye?`,
      [
        {
          text: 'Kach',
          onPress: () => finalizePayment('cash'),
        },
        {
          text: 'Kat',
          onPress: () => finalizePayment('card'),
        },
        {
          text: 'Moncash',
          onPress: () => finalizePayment('mobile_money'),
        },
        { text: 'Anile', style: 'cancel' },
      ]
    );
  };

  const finalizePayment = (paymentMethod: string) => {
    // TODO: Save to Firestore
    // TODO: mande atik restaurant yo nan kizin
    Alert.alert(
      'Siksè',
      `Vant ${total.toLocaleString()} HTG trete.\nMetòd: ${
        paymentMethod === 'cash' ? 'Kach' : paymentMethod === 'card' ? 'Kat' : 'Moncash'
      }`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            setCartOpen(false);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* Top Bar: Back + Search */}
      <YStack padding="$3" paddingTop="$5" gap="$3" backgroundColor="#1a1a2e">
        <XStack alignItems="center" gap="$3">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>
          <Text color="white" fontSize={18} fontWeight="bold" flex={1}>
            Nouvo Vant
          </Text>
          {/* Cart Button */}
          <TouchableOpacity onPress={() => setCartOpen(true)}>
            <YStack>
              <Ionicons name="cart" size={24} color="white" />
              {itemCount > 0 && (
                <YStack
                  position="absolute"
                  top={-6}
                  right={-8}
                  backgroundColor="#e94560"
                  width={18}
                  height={18}
                  borderRadius={9}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text color="white" fontSize={10} fontWeight="bold">{itemCount}</Text>
                </YStack>
              )}
            </YStack>
          </TouchableOpacity>
        </XStack>

        {/* Search Bar */}
        <XStack
          backgroundColor="#0a0a1a"
          borderRadius="$3"
          paddingHorizontal="$3"
          alignItems="center"
          borderWidth={1}
          borderColor="#333"
        >
          <Ionicons name="search" size={18} color="#888" />
          <Input
            flex={1}
            placeholder="Chèche pwodwi oswa eskanè kòd..."
            placeholderTextColor="#555"
            value={searchQuery}
            onChangeText={setSearchQuery}
            backgroundColor="transparent"
            borderWidth={0}
            color="white"
            fontSize={14}
            paddingHorizontal="$2"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#888" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => Alert.alert('Eskanè', 'Fonksyon eskanè ap vini byento')}>
              <Ionicons name="barcode-outline" size={20} color="#e94560" />
            </TouchableOpacity>
          )}
        </XStack>

        {/* Category Filter */}
        <XStack gap="$2">
          {(['all', 'bar', 'restaurant'] as const).map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setCategoryFilter(cat)}
              style={{ flex: 1 }}
            >
              <YStack
                backgroundColor={categoryFilter === cat ? '#e94560' : '#0a0a1a'}
                paddingVertical="$2"
                borderRadius="$2"
                alignItems="center"
                borderWidth={1}
                borderColor={categoryFilter === cat ? '#e94560' : '#333'}
              >
                <Text
                  color="white"
                  fontSize={12}
                  fontWeight={categoryFilter === cat ? 'bold' : '400'}
                >
                  {cat === 'all' ? 'Tout' : cat === 'bar' ? 'Ba' : 'Resto'}
                </Text>
              </YStack>
            </TouchableOpacity>
          ))}
        </XStack>
      </YStack>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={PRODUCT_COLUMNS}
        contentContainerStyle={{ padding: 16, paddingBottom: cartItems.length > 0 ? 100 : 16 }}
        columnWrapperStyle={{ gap: PRODUCT_GAP, marginBottom: PRODUCT_GAP }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <YStack alignItems="center" padding="$6">
            <Ionicons name="search" size={40} color="#333" />
            <Text color="#555" fontSize={14} marginTop="$2">
              Pa gen pwodwi koresponn
            </Text>
          </YStack>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => handleAddToCart(item)}
            cartQty={cartQtyMap[item.id] || 0}
          />
        )}
      />

      {/* Floating Cart Bar (when items in cart) */}
      {cartItems.length > 0 && (
        <TouchableOpacity
          onPress={() => setCartOpen(true)}
          activeOpacity={0.9}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <XStack
            backgroundColor="#e94560"
            paddingHorizontal="$4"
            paddingVertical="$4"
            alignItems="center"
            justifyContent="space-between"
          >
            <XStack alignItems="center" gap="$2">
              <YStack
                width={28}
                height={28}
                borderRadius={14}
                backgroundColor="rgba(255,255,255,0.2)"
                alignItems="center"
                justifyContent="center"
              >
                <Text color="white" fontSize={13} fontWeight="bold">{itemCount}</Text>
              </YStack>
              <Text color="white" fontSize={15} fontWeight="600">Panye</Text>
            </XStack>
            <XStack alignItems="center" gap="$2">
              <Text color="white" fontSize={18} fontWeight="bold">{total.toLocaleString()} HTG</Text>
              <Ionicons name="chevron-up" size={18} color="white" />
            </XStack>
          </XStack>
        </TouchableOpacity>
      )}

      {/* Cart Sheet */}
      <Sheet
        modal
        open={cartOpen}
        onOpenChange={setCartOpen}
        snapPoints={[85]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay backgroundColor="rgba(0,0,0,0.7)" />
        <Sheet.Frame backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20}>
          <Sheet.Handle backgroundColor="#333" />

          <YStack flex={1}>
            {/* Cart Header */}
            <XStack
              padding="$4"
              justifyContent="space-between"
              alignItems="center"
              borderBottomWidth={1}
              borderBottomColor="#222"
            >
              <XStack alignItems="center" gap="$2">
                <Ionicons name="cart" size={20} color="#e94560" />
                <Text color="white" fontSize={18} fontWeight="bold">
                  Panye ({itemCount} atik)
                </Text>
              </XStack>
              <TouchableOpacity
                onPress={() => {
                  Alert.alert('Vide Panye', 'Eske ou sèten ou vle vide panye a?', [
                    { text: 'Non', style: 'cancel' },
                    {
                      text: 'Wi',
                      style: 'destructive',
                      onPress: () => clearCart(),
                    },
                  ]);
                }}
              >
                <Text color="#e94560" fontSize={13}>Vide Panye</Text>
              </TouchableOpacity>
            </XStack>

            {/* Cart Items */}
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item.productId}
              contentContainerStyle={{ padding: 16, gap: 8 }}
              renderItem={({ item }) => (
                <CartItemRow
                  item={item}
                  onIncrement={() => increment(item.productId)}
                  onDecrement={() => decrement(item.productId)}
                  onRemove={() => removeItem(item.productId)}
                />
              )}
              ListEmptyComponent={
                <YStack alignItems="center" padding="$6">
                  <Ionicons name="cart-outline" size={40} color="#333" />
                  <Text color="#555" fontSize={14} marginTop="$2">
                    Panye a vid
                  </Text>
                </YStack>
              }
            />

            {/* Cart Footer: Totals + Process Receipt */}
            {cartItems.length > 0 && (
              <YStack
                padding="$4"
                borderTopWidth={1}
                borderTopColor="#222"
                gap="$2"
              >
                <XStack justifyContent="space-between">
                  <Text color="#888" fontSize={13}>Soutotal</Text>
                  <Text color="#ccc" fontSize={13}>{subtotal.toLocaleString()} HTG</Text>
                </XStack>
                <XStack justifyContent="space-between">
                  <Text color="#888" fontSize={13}>Taks (10%)</Text>
                  <Text color="#ccc" fontSize={13}>{tax.toLocaleString()} HTG</Text>
                </XStack>
                <XStack
                  justifyContent="space-between"
                  paddingTop="$2"
                  borderTopWidth={1}
                  borderTopColor="#222"
                >
                  <Text color="white" fontSize={16} fontWeight="bold">Total</Text>
                  <Text color="#e94560" fontSize={20} fontWeight="bold">
                    {total.toLocaleString()} HTG
                  </Text>
                </XStack>

                {/* Process Receipt Button */}
                <Button
                  backgroundColor="#27ae60"
                  height={54}
                  borderRadius="$3"
                  marginTop="$2"
                  pressStyle={{ backgroundColor: '#219a52' }}
                  onPress={handleProcessReceipt}
                >
                  <XStack alignItems="center" gap="$2">
                    <Ionicons name="receipt" size={20} color="white" />
                    <Text color="white" fontSize={17} fontWeight="bold">
                      Trete Resi — {total.toLocaleString()} HTG
                    </Text>
                  </XStack>
                </Button>
              </YStack>
            )}
          </YStack>
        </Sheet.Frame>
      </Sheet>
    </YStack>
  );
}
