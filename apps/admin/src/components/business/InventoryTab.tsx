// ============================================================
// APT Admin - Inventory Tab
// Jesyon envantè: CRUD pwodui, pri acha, stok, ba/restoran
// ============================================================

import React, { useState } from 'react';
import { FlatList, Modal, Alert } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button, Input, Switch } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { PRODUCT_TARGET_LABELS } from '@apt/config';
import type { Product, ProductTarget } from '@apt/types';

interface InventoryTabProps {
  businessId: string;
  products: Product[];
  businessType: string;
}

export function InventoryTab({ businessId, products: initialProducts, businessType }: InventoryTabProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [filterTarget, setFilterTarget] = useState<'all' | ProductTarget>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [formName, setFormName] = useState('');
  const [formTarget, setFormTarget] = useState<ProductTarget>('bar');
  const [formPurchasePrice, setFormPurchasePrice] = useState('');
  const [formSellingPrice, setFormSellingPrice] = useState('');
  const [formStock, setFormStock] = useState('');
  const [formMinStock, setFormMinStock] = useState('');
  const [formUnit, setFormUnit] = useState('boutèy');

  const showRestaurantFilter = businessType === 'bar_resto' || businessType === 'restaurant';

  const filteredProducts = products.filter((p) => {
    const matchTarget = filterTarget === 'all' || p.target === filterTarget;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTarget && matchSearch;
  });

  const resetForm = () => {
    setFormName('');
    setFormTarget('bar');
    setFormPurchasePrice('');
    setFormSellingPrice('');
    setFormStock('');
    setFormMinStock('');
    setFormUnit('boutèy');
    setEditingProduct(null);
  };

  const openAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormTarget(product.target);
    setFormPurchasePrice(String(product.purchasePrice));
    setFormSellingPrice(product.sellingPrice ? String(product.sellingPrice) : '');
    setFormStock(String(product.stock));
    setFormMinStock(String(product.minStock));
    setFormUnit(product.unit);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (!formName.trim() || !formPurchasePrice) return;

    const productData: Product = {
      id: editingProduct?.id || `p-${Date.now()}`,
      businessId,
      name: formName.trim(),
      target: formTarget,
      purchasePrice: Number(formPurchasePrice),
      sellingPrice: formSellingPrice ? Number(formSellingPrice) : undefined,
      stock: Number(formStock) || 0,
      minStock: Number(formMinStock) || 0,
      unit: formUnit,
      isAvailable: true,
      createdAt: editingProduct?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? productData : p)));
    } else {
      setProducts([productData, ...products]);
    }

    setShowAddModal(false);
    resetForm();
  };

  const handleDelete = (product: Product) => {
    Alert.alert(
      'Efase Pwodui',
      `Èske w sèten w vle efase "${product.name}"?`,
      [
        { text: 'Anile', style: 'cancel' },
        { text: 'Efase', style: 'destructive', onPress: () => setProducts(products.filter((p) => p.id !== product.id)) },
      ]
    );
  };

  const handleAddStock = (product: Product) => {
    Alert.prompt?.(
      'Ajoute Stok',
      `Konbyen ${product.unit} ou vle ajoute pou "${product.name}"?`,
      (text: string) => {
        const qty = Number(text);
        if (qty > 0) {
          setProducts(products.map((p) => (p.id === product.id ? { ...p, stock: p.stock + qty } : p)));
        }
      }
    );
    // Fallback for Android
    setProducts(products.map((p) => (p.id === product.id ? { ...p, stock: p.stock + 10 } : p)));
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const isLowStock = item.stock <= item.minStock;
    const margin = item.sellingPrice ? item.sellingPrice - item.purchasePrice : null;
    const hasNegativeMargin = margin !== null && margin < 0;

    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        marginBottom="$2"
        borderWidth={1}
        borderColor={isLowStock ? '#e74c3c44' : hasNegativeMargin ? '#f39c1244' : '#333'}
      >
        <XStack justifyContent="space-between" alignItems="flex-start">
          <YStack flex={1} gap="$1">
            <XStack alignItems="center" gap="$2">
              <Text color="white" fontSize={14} fontWeight="600">{item.name}</Text>
              <YStack
                backgroundColor={item.target === 'bar' ? '#0f346022' : '#53348322'}
                paddingHorizontal="$2"
                paddingVertical={2}
                borderRadius="$2"
              >
                <Text
                  color={item.target === 'bar' ? '#3498db' : '#9b59b6'}
                  fontSize={10}
                  fontWeight="600"
                >
                  {PRODUCT_TARGET_LABELS[item.target]}
                </Text>
              </YStack>
            </XStack>
            <XStack gap="$3">
              <Text color="#888" fontSize={12}>
                Pri Acha: <Text color="#f39c12" fontSize={12}>{item.purchasePrice} HTG</Text>
              </Text>
              {item.sellingPrice !== undefined && (
                <Text color="#888" fontSize={12}>
                  Pri Vant: <Text color="#27ae60" fontSize={12}>{item.sellingPrice} HTG</Text>
                </Text>
              )}
            </XStack>
            <XStack gap="$3" alignItems="center">
              <XStack alignItems="center" gap="$1">
                <Ionicons name="cube" size={12} color={isLowStock ? '#e74c3c' : '#888'} />
                <Text color={isLowStock ? '#e74c3c' : '#888'} fontSize={12} fontWeight={isLowStock ? 'bold' : '400'}>
                  {item.stock} {item.unit}
                </Text>
              </XStack>
              {isLowStock && (
                <XStack alignItems="center" gap="$1">
                  <Ionicons name="warning" size={12} color="#e74c3c" />
                  <Text color="#e74c3c" fontSize={10} fontWeight="bold">Stok ba!</Text>
                </XStack>
              )}
              {hasNegativeMargin && (
                <XStack alignItems="center" gap="$1">
                  <Ionicons name="alert-circle" size={12} color="#f39c12" />
                  <Text color="#f39c12" fontSize={10} fontWeight="bold">Maj negatif!</Text>
                </XStack>
              )}
            </XStack>
          </YStack>

          {/* Actions */}
          <XStack gap="$1">
            <Button
              size="$2"
              circular
              backgroundColor="#27ae6022"
              onPress={() => handleAddStock(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons name="add" size={16} color="#27ae60" />
            </Button>
            <Button
              size="$2"
              circular
              backgroundColor="#3498db22"
              onPress={() => openEdit(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons name="create" size={16} color="#3498db" />
            </Button>
            <Button
              size="$2"
              circular
              backgroundColor="#e74c3c22"
              onPress={() => handleDelete(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons name="trash" size={16} color="#e74c3c" />
            </Button>
          </XStack>
        </XStack>
      </Card>
    );
  };

  return (
    <YStack flex={1}>
      {/* Search + Filters */}
      <YStack padding="$3" gap="$2">
        <Input
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Chèche pwodui..."
          placeholderTextColor="#555"
          backgroundColor="#1a1a2e"
          borderColor="#333"
          color="white"
          fontSize={14}
        />

        {showRestaurantFilter && (
          <XStack gap="$2">
            {(['all', 'bar', 'restaurant'] as const).map((target) => (
              <Button
                key={target}
                flex={1}
                size="$3"
                backgroundColor={filterTarget === target ? '#e9456022' : '#1a1a2e'}
                borderColor={filterTarget === target ? '#e94560' : '#333'}
                borderWidth={1}
                borderRadius="$2"
                onPress={() => setFilterTarget(target)}
              >
                <Text
                  color={filterTarget === target ? '#e94560' : '#888'}
                  fontSize={12}
                  fontWeight={filterTarget === target ? 'bold' : '400'}
                >
                  {target === 'all' ? 'Tout' : PRODUCT_TARGET_LABELS[target]}
                </Text>
              </Button>
            ))}
          </XStack>
        )}
      </YStack>

      {/* Product count */}
      <XStack paddingHorizontal="$3" justifyContent="space-between" alignItems="center" marginBottom="$2">
        <Text color="#888" fontSize={12}>{filteredProducts.length} pwodui</Text>
        <Button
          size="$3"
          backgroundColor="#e94560"
          borderRadius="$2"
          onPress={openAdd}
          icon={<Ionicons name="add-circle" size={16} color="white" />}
          pressStyle={{ backgroundColor: '#d63851' }}
        >
          <Text color="white" fontSize={12} fontWeight="bold">Ajoute Pwodui</Text>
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
            <Ionicons name="cube-outline" size={48} color="#333" />
            <Text color="#555" marginTop="$2">Pa gen pwodui</Text>
          </YStack>
        }
      />

      {/* Add/Edit Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent
        onRequestClose={() => { setShowAddModal(false); resetForm(); }}
      >
        <YStack flex={1} backgroundColor="rgba(0,0,0,0.85)" paddingTop="$8">
          <YStack flex={1} backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20} padding="$4">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$4">
              <H4 color="white" fontSize={18}>
                {editingProduct ? 'Modifye Pwodui' : 'Nouvo Pwodui'}
              </H4>
              <Button
                size="$3"
                circular
                backgroundColor="#333"
                onPress={() => { setShowAddModal(false); resetForm(); }}
              >
                <Ionicons name="close" size={20} color="white" />
              </Button>
            </XStack>

            <FlatList
              data={[1]}
              keyExtractor={() => 'form'}
              renderItem={() => (
                <YStack gap="$3">
                  {/* Name */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Non Pwodui *</Text>
                    <Input
                      value={formName}
                      onChangeText={setFormName}
                      placeholder="Ex: Prestige"
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                    />
                  </YStack>

                  {/* Target */}
                  {(businessType === 'bar_resto') && (
                    <YStack>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Destinasyon</Text>
                      <XStack gap="$2">
                        <Button
                          flex={1}
                          backgroundColor={formTarget === 'bar' ? '#3498db22' : '#1a1a2e'}
                          borderColor={formTarget === 'bar' ? '#3498db' : '#333'}
                          borderWidth={1}
                          onPress={() => setFormTarget('bar')}
                        >
                          <Text color={formTarget === 'bar' ? '#3498db' : '#888'}>Ba</Text>
                        </Button>
                        <Button
                          flex={1}
                          backgroundColor={formTarget === 'restaurant' ? '#9b59b622' : '#1a1a2e'}
                          borderColor={formTarget === 'restaurant' ? '#9b59b6' : '#333'}
                          borderWidth={1}
                          onPress={() => setFormTarget('restaurant')}
                        >
                          <Text color={formTarget === 'restaurant' ? '#9b59b6' : '#888'}>Restoran</Text>
                        </Button>
                      </XStack>
                    </YStack>
                  )}

                  {/* Purchase Price */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Pri Acha (HTG) *</Text>
                    <Input
                      value={formPurchasePrice}
                      onChangeText={setFormPurchasePrice}
                      placeholder="0"
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                      keyboardType="numeric"
                    />
                  </YStack>

                  {/* Selling Price (bar only) */}
                  {formTarget === 'bar' && (
                    <YStack>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Pri Vant (HTG)</Text>
                      <Input
                        value={formSellingPrice}
                        onChangeText={setFormSellingPrice}
                        placeholder="0"
                        placeholderTextColor="#555"
                        backgroundColor="#1a1a2e"
                        borderColor="#333"
                        color="white"
                        keyboardType="numeric"
                      />
                    </YStack>
                  )}

                  {/* Stock + Min Stock */}
                  <XStack gap="$2">
                    <YStack flex={1}>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Stok Aktyèl</Text>
                      <Input
                        value={formStock}
                        onChangeText={setFormStock}
                        placeholder="0"
                        placeholderTextColor="#555"
                        backgroundColor="#1a1a2e"
                        borderColor="#333"
                        color="white"
                        keyboardType="numeric"
                      />
                    </YStack>
                    <YStack flex={1}>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Stok Minimòm</Text>
                      <Input
                        value={formMinStock}
                        onChangeText={setFormMinStock}
                        placeholder="0"
                        placeholderTextColor="#555"
                        backgroundColor="#1a1a2e"
                        borderColor="#333"
                        color="white"
                        keyboardType="numeric"
                      />
                    </YStack>
                  </XStack>

                  {/* Unit */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Inite</Text>
                    <XStack gap="$2" flexWrap="wrap">
                      {['boutèy', 'kann', 'sak', 'liv', 'rejim', 'pake', 'galon'].map((unit) => (
                        <Button
                          key={unit}
                          size="$2"
                          backgroundColor={formUnit === unit ? '#e9456022' : '#1a1a2e'}
                          borderColor={formUnit === unit ? '#e94560' : '#333'}
                          borderWidth={1}
                          borderRadius="$2"
                          onPress={() => setFormUnit(unit)}
                        >
                          <Text color={formUnit === unit ? '#e94560' : '#888'} fontSize={12}>{unit}</Text>
                        </Button>
                      ))}
                    </XStack>
                  </YStack>

                  {/* Save Button */}
                  <Button
                    backgroundColor="#e94560"
                    color="white"
                    fontWeight="bold"
                    height={50}
                    borderRadius="$3"
                    onPress={handleSave}
                    disabled={!formName.trim() || !formPurchasePrice}
                    opacity={!formName.trim() || !formPurchasePrice ? 0.5 : 1}
                    pressStyle={{ backgroundColor: '#d63851' }}
                    marginTop="$2"
                  >
                    <Text color="white" fontWeight="bold">
                      {editingProduct ? 'Modifye' : 'Anrejistre'}
                    </Text>
                  </Button>

                  <YStack height={60} />
                </YStack>
              )}
            />
          </YStack>
        </YStack>
      </Modal>
    </YStack>
  );
}
