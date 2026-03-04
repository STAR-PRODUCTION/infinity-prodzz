// ============================================================
// APT Tablet - Ekran Meni (Menu Browsing)
// Browse pa kategori, chèche pwodwi, ajoute nan pànye
// ============================================================

import React, { useState, useMemo, useCallback } from 'react';
import { FlatList, Dimensions, TouchableOpacity, Animated } from 'react-native';
import { YStack, XStack, Text, Button, Input, ScrollView, Card } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOrders } from '../src/contexts/OrderContext';
import { menuCategories, menuProducts, businessConfig, type MenuProduct, type MenuCategory } from '../src/data/mockData';

const { width } = Dimensions.get('window');
const PRODUCT_CARD_WIDTH = (width - 56) / 2;

export default function MenuScreen() {
  const router = useRouter();
  const { addItem, currentDraft, draftItemCount, draftTotal } = useOrders();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  // ═══ FILTRAJ PWODWI ═══
  const filteredProducts = useMemo(() => {
    let products = menuProducts.filter(p => p.isAvailable);

    if (selectedCategory !== 'all') {
      products = products.filter(p => p.categoryId === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    return products;
  }, [selectedCategory, searchQuery]);

  // ═══ AJOUTE PWODWI ═══
  const handleAddItem = useCallback((product: MenuProduct) => {
    addItem(product);
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 600);
  }, [addItem]);

  // ═══ JWEN KANTITE NAN PÀNYE ═══
  const getItemQuantity = useCallback((productId: string) => {
    return currentDraft?.items.find(i => i.productId === productId)?.quantity || 0;
  }, [currentDraft]);

  // ═══ RANN KATEGORI ═══
  const renderCategory = ({ item }: { item: MenuCategory | { id: string; name: string; icon: string } }) => {
    const isSelected = selectedCategory === item.id;
    return (
      <TouchableOpacity onPress={() => setSelectedCategory(item.id)} activeOpacity={0.7}>
        <YStack
          backgroundColor={isSelected ? '#e9456033' : '#1a1a2e'}
          borderColor={isSelected ? '#e94560' : '#333'}
          borderWidth={1}
          borderRadius="$3"
          paddingHorizontal="$3"
          paddingVertical="$2"
          alignItems="center"
          minWidth={80}
          gap={4}
        >
          <Text fontSize={22}>{item.icon}</Text>
          <Text
            color={isSelected ? '#e94560' : '#aaa'}
            fontSize={11}
            fontWeight={isSelected ? '700' : '400'}
            numberOfLines={1}
          >
            {item.name}
          </Text>
        </YStack>
      </TouchableOpacity>
    );
  };

  // ═══ RANN PWODWI ═══
  const renderProduct = ({ item }: { item: MenuProduct }) => {
    const qty = getItemQuantity(item.id);
    const justAdded = addedItems[item.id];
    const price = item.sellingPrice || item.purchasePrice * 2;
    const category = menuCategories.find(c => c.id === item.categoryId);

    return (
      <TouchableOpacity onPress={() => handleAddItem(item)} activeOpacity={0.7}>
        <YStack
          width={PRODUCT_CARD_WIDTH}
          backgroundColor={justAdded ? '#e9456015' : '#1a1a2e'}
          borderRadius="$3"
          borderWidth={qty > 0 ? 2 : 1}
          borderColor={qty > 0 ? '#e9456066' : '#333'}
          overflow="hidden"
        >
          {/* Imaj/Emoji pwodwi */}
          <YStack
            height={90}
            backgroundColor="#0f0f23"
            alignItems="center"
            justifyContent="center"
          >
            <Text fontSize={40}>{item.imageUrl || ''}</Text>
            {!item.imageUrl && <Ionicons name="cube-outline" size={40} color="#555" />}
            {/* Badge target (bar/restaurant) */}
            <YStack
              position="absolute"
              top={6}
              right={6}
              backgroundColor={item.target === 'bar' ? '#3498db22' : '#9b59b622'}
              paddingHorizontal={6}
              paddingVertical={2}
              borderRadius={8}
            >
              <Text
                fontSize={8}
                fontWeight="600"
                color={item.target === 'bar' ? '#3498db' : '#9b59b6'}
              >
                {item.target === 'bar' ? 'BAR' : 'RESTO'}
              </Text>
            </YStack>
            {/* Badge kantite */}
            {qty > 0 && (
              <YStack
                position="absolute"
                top={6}
                left={6}
                width={22}
                height={22}
                borderRadius={11}
                backgroundColor="#e94560"
                alignItems="center"
                justifyContent="center"
              >
                <Text color="white" fontSize={11} fontWeight="700">{qty}</Text>
              </YStack>
            )}
          </YStack>

          {/* Info pwodwi */}
          <YStack padding="$2" gap={4}>
            <Text color="white" fontSize={13} fontWeight="600" numberOfLines={1}>
              {item.name}
            </Text>
            <Text color="#888" fontSize={10} numberOfLines={1}>
              {item.description}
            </Text>
            <XStack justifyContent="space-between" alignItems="center" marginTop={2}>
              <Text color="#e94560" fontSize={15} fontWeight="700">
                {price.toLocaleString()} {businessConfig.currency}
              </Text>
              {item.stock <= item.minStock && (
                <XStack alignItems="center" gap={2}>
                  <Ionicons name="alert-circle" size={10} color="#f39c12" />
                  <Text fontSize={8} color="#f39c12">Ba</Text>
                </XStack>
              )}
            </XStack>
          </YStack>
        </YStack>
      </TouchableOpacity>
    );
  };

  const allCategory = { id: 'all', name: 'Tout', icon: '�' };
  const categories = [allCategory, ...menuCategories];

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">

      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingTop="$6" paddingBottom="$3" paddingHorizontal="$4" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center" marginBottom="$3">
          <TouchableOpacity onPress={() => router.back()}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={22} color="#e94560" />
              <Text color="#e94560" fontSize={14}>Retounen</Text>
            </XStack>
          </TouchableOpacity>

          <Text color="white" fontSize={18} fontWeight="700">Meni</Text>

          {currentDraft && (
            <Text color="#888" fontSize={12}>
              Tab {currentDraft.tableNumber} • {currentDraft.waiterName}
            </Text>
          )}
        </XStack>

        {/* Chèche */}
        <XStack alignItems="center" backgroundColor="#0a0a1a" borderRadius="$2" borderColor="#333" borderWidth={1} paddingHorizontal="$2">
          <Ionicons name="search" size={18} color="#555" />
          <Input
            flex={1}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Chèche pwodwi..."
            backgroundColor="transparent"
            borderWidth={0}
            color="white"
            placeholderTextColor="#555"
            fontSize={14}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#555" />
            </TouchableOpacity>
          )}
        </XStack>
      </YStack>

      {/* ═══ KATEGORI HORIZONTAL ═══ */}
      <YStack paddingVertical="$2" borderBottomWidth={1} borderBottomColor="#222">
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
        />
      </YStack>

      {/* ═══ KONTE REZILTA ═══ */}
      <XStack paddingHorizontal="$4" paddingVertical="$2" justifyContent="space-between" alignItems="center">
        <Text color="#888" fontSize={12}>
          {filteredProducts.length} pwodwi disponib
        </Text>
        {selectedCategory !== 'all' && (
          <TouchableOpacity onPress={() => setSelectedCategory('all')}>
            <Text color="#e94560" fontSize={12}>Wè tout</Text>
          </TouchableOpacity>
        )}
      </XStack>

      {/* ═══ GRID PWODWI ═══ */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: draftItemCount > 0 ? 100 : 20, gap: 12 }}
        columnWrapperStyle={{ gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <YStack alignItems="center" padding="$8" gap="$3">
            <Ionicons name="search" size={40} color="#555" />
            <Text color="#888" fontSize={16}>Pa jwenn pwodwi</Text>
            <Text color="#555" fontSize={12}>Eseye yon lòt kategori oswa rechèch</Text>
          </YStack>
        }
      />

      {/* ═══ FLOATING CART BAR ═══ */}
      {draftItemCount > 0 && (
        <YStack
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          backgroundColor="#1a1a2e"
          borderTopWidth={1}
          borderTopColor="#333"
          padding="$3"
          paddingHorizontal="$4"
        >
          <TouchableOpacity onPress={() => router.push('/cart')} activeOpacity={0.8}>
            <XStack
              backgroundColor="#e94560"
              borderRadius="$4"
              height={52}
              alignItems="center"
              justifyContent="space-between"
              paddingHorizontal="$4"
            >
              <XStack alignItems="center" gap="$2">
                <YStack
                  width={26}
                  height={26}
                  borderRadius={13}
                  backgroundColor="rgba(255,255,255,0.2)"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Text color="white" fontSize={13} fontWeight="700">{draftItemCount}</Text>
                </YStack>
                <Text color="white" fontSize={16} fontWeight="600">Wè Pànye</Text>
              </XStack>

              <Text color="white" fontSize={16} fontWeight="700">
                {draftTotal.toLocaleString()} {businessConfig.currency}
              </Text>
            </XStack>
          </TouchableOpacity>
        </YStack>
      )}
    </YStack>
  );
}
