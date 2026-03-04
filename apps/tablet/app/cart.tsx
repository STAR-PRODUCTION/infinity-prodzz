// ============================================================
// APT Tablet - Ekran Pànye / Resi (Cart & Receipt)
// Rezime kòmand, edit kantite, nòt, voye bay kès
// Resi konplè ak seksyon bar vs restoran
// ============================================================

import React, { useState } from 'react';
import { FlatList, TouchableOpacity, Alert } from 'react-native';
import { YStack, XStack, Text, Button, ScrollView, Card, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOrders } from '../src/contexts/OrderContext';
import { businessConfig, type TabletOrderItem } from '../src/data/mockData';

export default function CartScreen() {
  const router = useRouter();
  const {
    currentDraft, removeItem, updateQuantity, updateNotes,
    clearDraft, sendOrder, draftItemCount, draftTotal,
  } = useOrders();
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  if (!currentDraft || currentDraft.items.length === 0) {
    return (
      <YStack flex={1} backgroundColor="#0a0a1a" alignItems="center" justifyContent="center" gap="$4" padding="$4">
        <Ionicons name="cart-outline" size={60} color="#555" />
        <Text color="white" fontSize={20} fontWeight="700">Pànye a Vid</Text>
        <Text color="#888" fontSize={14} textAlign="center">
          Ale nan meni a pou ajoute pwodwi nan kòmand ou
        </Text>
        <Button
          backgroundColor="#e94560"
          pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
          borderRadius="$4"
          onPress={() => router.back()}
          marginTop="$4"
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="restaurant-outline" size={18} color="white" />
            <Text color="white" fontSize={14} fontWeight="600">Retounen nan Meni</Text>
          </XStack>
        </Button>
      </YStack>
    );
  }

  // ═══ SEPARE pa seksyon: bar vs restoran ═══
  const barItems = currentDraft.items.filter(i => i.target === 'bar');
  const restoItems = currentDraft.items.filter(i => i.target === 'restaurant');

  const handleStartNoteEdit = (item: TabletOrderItem) => {
    setEditingNotes(item.id);
    setNoteText(item.notes);
  };

  const handleSaveNote = (itemId: string) => {
    updateNotes(itemId, noteText);
    setEditingNotes(null);
    setNoteText('');
  };

  const handleRemoveItem = (item: TabletOrderItem) => {
    Alert.alert(
      'Retire Atik',
      `Retire ${item.name} nan kòmand lan?`,
      [
        { text: 'Non', style: 'cancel' },
        { text: 'Wi, retire', style: 'destructive', onPress: () => removeItem(item.id) },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      'Efase Tout',
      'Efase tout atik nan pànye a?',
      [
        { text: 'Non', style: 'cancel' },
        { text: 'Wi, efase tout', style: 'destructive', onPress: () => {
          clearDraft();
          router.back();
        }},
      ]
    );
  };

  const handleSendOrder = () => {
    Alert.alert(
      'Voye Kòmand',
      `Voye kòmand Tab ${currentDraft.tableNumber} bay kès?\n\n${draftItemCount} atik — ${draftTotal.toLocaleString()} ${businessConfig.currency}`,
      [
        { text: 'Anile', style: 'cancel' },
        {
          text: 'Wi, voye kès',
          onPress: () => {
            sendOrder();
            Alert.alert(
              'Kòmand Voye',
              `Kòmand ${currentDraft.orderNumber} voye bay kès pou validasyon.\n\nOu ka suiv li nan ekran tracking.`,
              [{ text: 'OK', onPress: () => router.replace('/tracking') }]
            );
          },
        },
      ]
    );
  };

  const renderItem = (item: TabletOrderItem) => {
    const isEditing = editingNotes === item.id;

    return (
      <YStack
        key={item.id}
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        borderWidth={1}
        borderColor="#333"
        padding="$3"
        gap="$2"
      >
        <XStack justifyContent="space-between" alignItems="flex-start">
          {/* Imaj + Enfòmasyon */}
          <XStack gap="$2" flex={1}>
            <YStack
              width={44}
              height={44}
              borderRadius="$2"
              backgroundColor="#0f0f23"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize={24}>{item.imageUrl}</Text>
            </YStack>
            <YStack flex={1} gap={2}>
              <Text color="white" fontSize={14} fontWeight="600">{item.name}</Text>
              <XStack alignItems="center" gap="$1">
                <YStack
                  backgroundColor={item.target === 'bar' ? '#3498db22' : '#9b59b622'}
                  paddingHorizontal={6}
                  paddingVertical={1}
                  borderRadius={6}
                >
                  <Text
                    fontSize={9}
                    fontWeight="600"
                    color={item.target === 'bar' ? '#3498db' : '#9b59b6'}
                  >
                    {item.target === 'bar' ? 'BAR' : 'RESTORAN'}
                  </Text>
                </YStack>
                <Text color="#888" fontSize={11}>
                  {item.unitPrice.toLocaleString()} {businessConfig.currency} × {item.quantity}
                </Text>
              </XStack>
            </YStack>
          </XStack>

          {/* Total + Retire */}
          <YStack alignItems="flex-end" gap={4}>
            <Text color="#e94560" fontSize={15} fontWeight="700">
              {item.total.toLocaleString()} {businessConfig.currency}
            </Text>
            <TouchableOpacity onPress={() => handleRemoveItem(item)}>
              <Ionicons name="trash-outline" size={16} color="#e74c3c" />
            </TouchableOpacity>
          </YStack>
        </XStack>

        {/* Kontrol kantite */}
        <XStack alignItems="center" justifyContent="space-between">
          <XStack alignItems="center" gap="$2">
            <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
              <YStack
                width={32}
                height={32}
                borderRadius={16}
                backgroundColor="#e9456022"
                alignItems="center"
                justifyContent="center"
              >
                <Ionicons name="remove" size={18} color="#e94560" />
              </YStack>
            </TouchableOpacity>

            <Text color="white" fontSize={16} fontWeight="700" minWidth={30} textAlign="center">
              {item.quantity}
            </Text>

            <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
              <YStack
                width={32}
                height={32}
                borderRadius={16}
                backgroundColor="#e9456022"
                alignItems="center"
                justifyContent="center"
              >
                <Ionicons name="add" size={18} color="#e94560" />
              </YStack>
            </TouchableOpacity>
          </XStack>

          {/* Nòt */}
          <TouchableOpacity onPress={() => handleStartNoteEdit(item)}>
            <XStack alignItems="center" gap={4}>
              <Ionicons
                name={item.notes ? 'chatbubble' : 'chatbubble-outline'}
                size={14}
                color={item.notes ? '#f39c12' : '#555'}
              />
              <Text color={item.notes ? '#f39c12' : '#555'} fontSize={11}>
                {item.notes ? 'Nòt' : 'Ajoute nòt'}
              </Text>
            </XStack>
          </TouchableOpacity>
        </XStack>

        {/* Edite nòt */}
        {isEditing && (
          <XStack gap="$2" alignItems="center">
            <Input
              flex={1}
              value={noteText}
              onChangeText={setNoteText}
              placeholder="Ex: byen kwit, pa pike..."
              backgroundColor="#0a0a1a"
              borderColor="#f39c1244"
              borderWidth={1}
              color="white"
              placeholderTextColor="#555"
              borderRadius="$2"
              fontSize={12}
              autoFocus
            />
            <TouchableOpacity onPress={() => handleSaveNote(item.id)}>
              <YStack backgroundColor="#27ae6033" paddingHorizontal="$2" paddingVertical="$1" borderRadius="$2">
                <Text color="#27ae60" fontSize={12} fontWeight="600">OK</Text>
              </YStack>
            </TouchableOpacity>
          </XStack>
        )}

        {/* Montre nòt egzistan */}
        {!isEditing && item.notes ? (
          <XStack backgroundColor="#f39c1211" borderRadius="$2" padding="$1" paddingHorizontal="$2">
            <XStack alignItems="center" gap={4}>
              <Ionicons name="chatbubble-outline" size={10} color="#f39c12" />
              <Text color="#f39c12" fontSize={11}>{item.notes}</Text>
            </XStack>
          </XStack>
        ) : null}
      </YStack>
    );
  };

  return (
    <YStack flex={1} backgroundColor="#0a0a1a">
      {/* ═══ HEADER ═══ */}
      <YStack backgroundColor="#1a1a2e" paddingTop="$6" paddingBottom="$3" paddingHorizontal="$4" borderBottomWidth={1} borderBottomColor="#333">
        <XStack justifyContent="space-between" alignItems="center">
          <TouchableOpacity onPress={() => router.back()}>
            <XStack alignItems="center" gap="$1">
              <Ionicons name="arrow-back" size={22} color="#e94560" />
              <Text color="#e94560" fontSize={14}>Meni</Text>
            </XStack>
          </TouchableOpacity>

          <YStack alignItems="center">
            <Text color="white" fontSize={18} fontWeight="700">Pànye / Resi</Text>
            <Text color="#888" fontSize={11}>
              {currentDraft.orderNumber} • Tab {currentDraft.tableNumber}
            </Text>
          </YStack>

          <TouchableOpacity onPress={handleClearAll}>
            <Text color="#e74c3c" fontSize={12}>Efase tout</Text>
          </TouchableOpacity>
        </XStack>
      </YStack>

      <ScrollView flex={1} contentContainerStyle={{ padding: 16, paddingBottom: 180, gap: 16 }}>
        {/* ═══ SEKSYON BAR ═══ */}
        {barItems.length > 0 && (
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <YStack width={8} height={8} borderRadius={4} backgroundColor="#3498db" />
              <Text color="#3498db" fontSize={14} fontWeight="600">
                Bar ({barItems.length} atik)
              </Text>
              <Text color="#555" fontSize={10}>→ livre imedyatman apre validasyon</Text>
            </XStack>
            {barItems.map(renderItem)}
          </YStack>
        )}

        {/* ═══ SEKSYON RESTORAN ═══ */}
        {restoItems.length > 0 && (
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <YStack width={8} height={8} borderRadius={4} backgroundColor="#9b59b6" />
              <Text color="#9b59b6" fontSize={14} fontWeight="600">
                Restoran ({restoItems.length} atik)
              </Text>
              <Text color="#555" fontSize={10}>→ voye nan kizin apre validasyon</Text>
            </XStack>
            {restoItems.map(renderItem)}
          </YStack>
        )}

        {/* ═══ RESI REZIME ═══ */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$4" borderColor="#333" borderWidth={1}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Ionicons name="receipt-outline" size={16} color="white" />
            <Text color="white" fontSize={14} fontWeight="700">Rezime Kòmand</Text>
          </XStack>

          <YStack gap="$2">
            {currentDraft.items.map(item => (
              <XStack key={item.id} justifyContent="space-between">
                <Text color="#ccc" fontSize={12} flex={1}>
                  {item.quantity}× {item.name}
                </Text>
                <Text color="#ccc" fontSize={12}>
                  {item.total.toLocaleString()} {businessConfig.currency}
                </Text>
              </XStack>
            ))}
          </YStack>

          <YStack height={1} backgroundColor="#333" marginVertical="$3" />

          <YStack gap="$1">
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={13}>Sou-total</Text>
              <Text color="#ccc" fontSize={13}>{currentDraft.subtotal.toLocaleString()} {businessConfig.currency}</Text>
            </XStack>
            <XStack justifyContent="space-between">
              <Text color="#888" fontSize={13}>Taks ({(businessConfig.taxRate * 100).toFixed(0)}%)</Text>
              <Text color="#ccc" fontSize={13}>{currentDraft.tax.toLocaleString()} {businessConfig.currency}</Text>
            </XStack>
            <YStack height={1} backgroundColor="#333" marginVertical="$1" />
            <XStack justifyContent="space-between">
              <Text color="white" fontSize={18} fontWeight="700">Total</Text>
              <Text color="#e94560" fontSize={18} fontWeight="700">
                {currentDraft.total.toLocaleString()} {businessConfig.currency}
              </Text>
            </XStack>
          </YStack>
        </Card>

        {/* ═══ ENFÒMASYON WOT ═══ */}
        <Card backgroundColor="#1a1a2e" borderRadius="$3" padding="$3" borderColor="#333" borderWidth={1}>
          <YStack gap="$2">
            <XStack alignItems="center" gap="$2">
              <Ionicons name="information-circle-outline" size={18} color="#3498db" />
              <Text color="#3498db" fontSize={12} fontWeight="600">Koman sa mache</Text>
            </XStack>
            <YStack gap="$1" paddingLeft="$4">
              <Text color="#888" fontSize={11}>1. Voye kòmand → Kès resevwa epi valide</Text>
              <Text color="#888" fontSize={11}>2. Atik bar → livre tousuit apre validasyon</Text>
              <Text color="#888" fontSize={11}>3. Atik restoran → voye nan kizin → prepare → prè → livre</Text>
              <Text color="#888" fontSize={11}>4. Ou ka suiv estati chak atik an reyèl</Text>
            </YStack>
          </YStack>
        </Card>
      </ScrollView>

      {/* ═══ BOTTOM BAR: AKSYON ═══ */}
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
        gap="$2"
      >
        {/* Rezime rapid */}
        <XStack justifyContent="space-between" alignItems="center">
          <Text color="#888" fontSize={12}>{draftItemCount} atik</Text>
          <Text color="white" fontSize={16} fontWeight="700">
            {draftTotal.toLocaleString()} {businessConfig.currency}
          </Text>
        </XStack>

        <XStack gap="$2">
          {/* Retounen nan meni */}
          <Button
            flex={1}
            backgroundColor="#e9456022"
            borderColor="#e9456044"
            borderWidth={1}
            pressStyle={{ backgroundColor: '#e9456033' }}
            borderRadius="$3"
            height={48}
            onPress={() => router.back()}
          >
            <XStack alignItems="center" gap="$1">
              <Ionicons name="add-circle-outline" size={18} color="#e94560" />
              <Text color="#e94560" fontSize={13} fontWeight="600">Ajoute plis</Text>
            </XStack>
          </Button>

          {/* Voye kòmand */}
          <Button
            flex={2}
            backgroundColor="#e94560"
            pressStyle={{ backgroundColor: '#d63851', scale: 0.98 }}
            borderRadius="$3"
            height={48}
            onPress={handleSendOrder}
          >
            <XStack alignItems="center" gap="$2">
              <Ionicons name="send" size={18} color="white" />
              <Text color="white" fontSize={15} fontWeight="700">Voye bay Kès</Text>
            </XStack>
          </Button>
        </XStack>
      </YStack>
    </YStack>
  );
}
