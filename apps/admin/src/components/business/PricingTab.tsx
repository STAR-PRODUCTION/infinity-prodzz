// ============================================================
// APT Admin - Pricing Tab
// Paj pri: Jis pou pwodui ba, pri vant, alèt si pa gen pri oswa maj negatif
// ============================================================

import React, { useState } from 'react';
import { FlatList, Alert } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import type { Product } from '@apt/types';

interface PricingTabProps {
  businessId: string;
  products: Product[];
  onUpdatePrice: (productId: string, newPrice: number) => void;
}

export function PricingTab({ businessId, products, onUpdatePrice }: PricingTabProps) {
  // Only bar products
  const barProducts = products.filter((p) => p.target === 'bar');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [filter, setFilter] = useState<'all' | 'missing' | 'negative'>('all');

  const getMargin = (product: Product) => {
    if (product.sellingPrice === undefined) return null;
    return product.sellingPrice - product.purchasePrice;
  };

  const getMarginPercent = (product: Product) => {
    if (product.sellingPrice === undefined || product.purchasePrice === 0) return null;
    return ((product.sellingPrice - product.purchasePrice) / product.purchasePrice) * 100;
  };

  const filteredProducts = barProducts.filter((p) => {
    if (filter === 'missing') return p.sellingPrice === undefined;
    if (filter === 'negative') {
      const margin = getMargin(p);
      return margin !== null && margin < 0;
    }
    return true;
  });

  const missingCount = barProducts.filter((p) => p.sellingPrice === undefined).length;
  const negativeCount = barProducts.filter((p) => {
    const m = getMargin(p);
    return m !== null && m < 0;
  }).length;

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditPrice(product.sellingPrice ? String(product.sellingPrice) : '');
  };

  const savePrice = (product: Product) => {
    const price = Number(editPrice);
    if (price > 0) {
      onUpdatePrice(product.id, price);
    }
    setEditingId(null);
    setEditPrice('');
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const margin = getMargin(item);
    const marginPercent = getMarginPercent(item);
    const isEditing = editingId === item.id;
    const hasMissing = item.sellingPrice === undefined;
    const hasNegative = margin !== null && margin < 0;
    const borderColor = hasMissing ? '#e74c3c' : hasNegative ? '#f39c12' : '#333';

    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        marginBottom="$2"
        borderWidth={hasMissing || hasNegative ? 2 : 1}
        borderColor={borderColor}
      >
        <XStack justifyContent="space-between" alignItems="center">
          <YStack flex={1} gap="$1">
            <XStack alignItems="center" gap="$2">
              <Text color="white" fontSize={14} fontWeight="600">{item.name}</Text>
              {hasMissing && (
                <XStack backgroundColor="#e74c3c22" paddingHorizontal="$2" paddingVertical={2} borderRadius="$1" alignItems="center" gap={4}>
                  <Ionicons name="alert-circle" size={10} color="#e74c3c" />
                  <Text color="#e74c3c" fontSize={9} fontWeight="bold">PA GEN PRI</Text>
                </XStack>
              )}
              {hasNegative && (
                <XStack backgroundColor="#f39c1222" paddingHorizontal="$2" paddingVertical={2} borderRadius="$1" alignItems="center" gap={4}>
                  <Ionicons name="warning" size={10} color="#f39c12" />
                  <Text color="#f39c12" fontSize={9} fontWeight="bold">MAJ NEGATIF</Text>
                </XStack>
              )}
            </XStack>
            <XStack gap="$4">
              <Text color="#888" fontSize={12}>
                <Text color="#888">Pri Acha: </Text>
                <Text color="#f39c12" fontWeight="600">{item.purchasePrice} HTG</Text>
              </Text>
              {item.sellingPrice !== undefined && (
                <Text color="#888" fontSize={12}>
                  <Text color="#888">Pri Vant: </Text>
                  <Text color="#27ae60" fontWeight="600">{item.sellingPrice} HTG</Text>
                </Text>
              )}
            </XStack>
            {margin !== null && (
              <XStack gap="$2" alignItems="center">
                <Text color="#888" fontSize={11}>Maj:</Text>
                <Text
                  color={margin >= 0 ? '#27ae60' : '#e74c3c'}
                  fontSize={12}
                  fontWeight="bold"
                >
                  {margin >= 0 ? '+' : ''}{margin} HTG
                </Text>
                {marginPercent !== null && (
                  <Text
                    color={marginPercent >= 0 ? '#27ae6088' : '#e74c3c88'}
                    fontSize={11}
                  >
                    ({marginPercent.toFixed(0)}%)
                  </Text>
                )}
              </XStack>
            )}
          </YStack>

          {/* Edit Price */}
          <YStack alignItems="flex-end">
            {isEditing ? (
              <XStack gap="$2" alignItems="center">
                <Input
                  value={editPrice}
                  onChangeText={setEditPrice}
                  keyboardType="numeric"
                  placeholder="Pri"
                  placeholderTextColor="#555"
                  backgroundColor="#0f0f20"
                  borderColor="#e94560"
                  color="white"
                  width={90}
                  height={36}
                  fontSize={13}
                  autoFocus
                />
                <Button
                  size="$2"
                  circular
                  backgroundColor="#27ae6033"
                  onPress={() => savePrice(item)}
                >
                  <Ionicons name="checkmark" size={16} color="#27ae60" />
                </Button>
                <Button
                  size="$2"
                  circular
                  backgroundColor="#e74c3c33"
                  onPress={() => setEditingId(null)}
                >
                  <Ionicons name="close" size={16} color="#e74c3c" />
                </Button>
              </XStack>
            ) : (
              <Button
                size="$2"
                backgroundColor="#3498db22"
                borderRadius="$2"
                onPress={() => startEdit(item)}
                paddingHorizontal="$3"
                pressStyle={{ opacity: 0.7 }}
              >
                <XStack alignItems="center" gap="$1">
                  <Ionicons name="pencil" size={12} color="#3498db" />
                  <Text color="#3498db" fontSize={11}>Chanje Pri</Text>
                </XStack>
              </Button>
            )}
          </YStack>
        </XStack>
      </Card>
    );
  };

  return (
    <YStack flex={1}>
      {/* Alerts Summary */}
      {(missingCount > 0 || negativeCount > 0) && (
        <YStack padding="$3" gap="$2">
          {missingCount > 0 && (
            <XStack
              backgroundColor="#e74c3c11"
              borderColor="#e74c3c44"
              borderWidth={1}
              borderRadius="$3"
              padding="$3"
              alignItems="center"
              gap="$2"
            >
              <Ionicons name="alert-circle" size={20} color="#e74c3c" />
              <YStack flex={1}>
                <Text color="#e74c3c" fontSize={13} fontWeight="bold">
                  {missingCount} pwodui san pri vant!
                </Text>
                <Text color="#e74c3c88" fontSize={11}>
                  Klike &quot;Chanje Pri&quot; pou mete pri vant sou yo.
                </Text>
              </YStack>
            </XStack>
          )}
          {negativeCount > 0 && (
            <XStack
              backgroundColor="#f39c1211"
              borderColor="#f39c1244"
              borderWidth={1}
              borderRadius="$3"
              padding="$3"
              alignItems="center"
              gap="$2"
            >
              <Ionicons name="warning" size={20} color="#f39c12" />
              <YStack flex={1}>
                <Text color="#f39c12" fontSize={13} fontWeight="bold">
                  {negativeCount} pwodui ak maj negatif!
                </Text>
                <Text color="#f39c1288" fontSize={11}>
                  Pri vant pi ba pase pri acha a.
                </Text>
              </YStack>
            </XStack>
          )}
        </YStack>
      )}

      {/* Filter Buttons */}
      <XStack paddingHorizontal="$3" gap="$2" marginBottom="$2">
        <Button
          flex={1}
          size="$3"
          backgroundColor={filter === 'all' ? '#e9456022' : '#1a1a2e'}
          borderColor={filter === 'all' ? '#e94560' : '#333'}
          borderWidth={1}
          borderRadius="$2"
          onPress={() => setFilter('all')}
        >
          <Text color={filter === 'all' ? '#e94560' : '#888'} fontSize={11} fontWeight={filter === 'all' ? 'bold' : '400'}>
            Tout ({barProducts.length})
          </Text>
        </Button>
        <Button
          flex={1}
          size="$3"
          backgroundColor={filter === 'missing' ? '#e74c3c22' : '#1a1a2e'}
          borderColor={filter === 'missing' ? '#e74c3c' : '#333'}
          borderWidth={1}
          borderRadius="$2"
          onPress={() => setFilter('missing')}
        >
          <Text color={filter === 'missing' ? '#e74c3c' : '#888'} fontSize={11} fontWeight={filter === 'missing' ? 'bold' : '400'}>
            San Pri ({missingCount})
          </Text>
        </Button>
        <Button
          flex={1}
          size="$3"
          backgroundColor={filter === 'negative' ? '#f39c1222' : '#1a1a2e'}
          borderColor={filter === 'negative' ? '#f39c12' : '#333'}
          borderWidth={1}
          borderRadius="$2"
          onPress={() => setFilter('negative')}
        >
          <Text color={filter === 'negative' ? '#f39c12' : '#888'} fontSize={11} fontWeight={filter === 'negative' ? 'bold' : '400'}>
            Negatif ({negativeCount})
          </Text>
        </Button>
      </XStack>

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 80 }}
        ListEmptyComponent={
          <YStack alignItems="center" paddingVertical="$8">
            <Ionicons
              name={filter === 'all' ? 'pricetag-outline' : 'checkmark-circle-outline'}
              size={48}
              color={filter === 'all' ? '#333' : '#27ae60'}
            />
            <Text color="#555" marginTop="$2">
              {filter === 'all' ? 'Pa gen pwodui ba' : filter === 'missing' ? 'Tout pwodui gen pri!' : 'Pa gen maj negatif!'}
            </Text>
          </YStack>
        }
      />
    </YStack>
  );
}
