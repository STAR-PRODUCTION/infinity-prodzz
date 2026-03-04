// ============================================================
// APT Admin - Receipts & Expenses Tab
// Resi: lis avèk filtre dat · Depans: ajoute depans
// ============================================================

import React, { useState, useMemo } from 'react';
import { FlatList, Modal, SectionList } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { EXPENSE_CATEGORY_LABELS } from '@apt/config';
import type { Receipt, Expense, ExpenseCategory } from '@apt/types';

interface ReceiptsTabProps {
  businessId: string;
  receipts: Receipt[];
  expenses: Expense[];
}

type ViewMode = 'receipts' | 'expenses';

const PAYMENT_LABELS: Record<string, string> = {
  cash: 'Kach',
  card: 'Kat',
  mobile_money: 'Moncash',
};

const PAYMENT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  cash: 'cash',
  card: 'card',
  mobile_money: 'phone-portrait',
};

export function ReceiptsTab({ businessId, receipts: initialReceipts, expenses: initialExpenses }: ReceiptsTabProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('receipts');
  const [receipts] = useState<Receipt[]>(initialReceipts);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showReceiptDetail, setShowReceiptDetail] = useState<Receipt | null>(null);

  // Date filter
  const today = new Date();
  const [filterDate, setFilterDate] = useState(
    today.toISOString().slice(0, 10)
  );

  // Expense form
  const [expAmount, setExpAmount] = useState('');
  const [expCategory, setExpCategory] = useState<ExpenseCategory>('ingredient');
  const [expDescription, setExpDescription] = useState('');

  // Filtered receipts by date
  const filteredReceipts = useMemo(() => {
    return receipts.filter((r) => {
      const rDate = new Date(r.createdAt).toISOString().slice(0, 10);
      return rDate === filterDate;
    });
  }, [receipts, filterDate]);

  // Stats for filtered receipts
  const receiptStats = useMemo(() => {
    const total = filteredReceipts.reduce((sum, r) => sum + r.total, 0);
    const printed = filteredReceipts.filter((r) => r.isPrinted).length;
    const cashTotal = filteredReceipts.filter((r) => r.paymentMethod === 'cash').reduce((s, r) => s + r.total, 0);
    const cardTotal = filteredReceipts.filter((r) => r.paymentMethod === 'card').reduce((s, r) => s + r.total, 0);
    const mobileTotal = filteredReceipts.filter((r) => r.paymentMethod === 'mobile_money').reduce((s, r) => s + r.total, 0);
    return { total, count: filteredReceipts.length, printed, cashTotal, cardTotal, mobileTotal };
  }, [filteredReceipts]);

  // Navigate date
  const changeDate = (delta: number) => {
    const d = new Date(filterDate);
    d.setDate(d.getDate() + delta);
    setFilterDate(d.toISOString().slice(0, 10));
  };

  const formatDate = (d: string) => {
    const date = new Date(d + 'T00:00:00');
    return date.toLocaleDateString('fr-HT', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleAddExpense = () => {
    if (!expAmount || !expDescription.trim()) return;

    const expense: Expense = {
      id: `e-${Date.now()}`,
      businessId,
      amount: Number(expAmount),
      category: expCategory,
      description: expDescription.trim(),
      date: new Date(),
      addedBy: 'admin',
      createdAt: new Date(),
    };

    setExpenses([expense, ...expenses]);
    setShowExpenseModal(false);
    setExpAmount('');
    setExpDescription('');
    setExpCategory('ingredient');
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const renderReceipt = ({ item }: { item: Receipt }) => {
    const time = new Date(item.createdAt).toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' });
    const payIcon = PAYMENT_ICONS[item.paymentMethod] || 'cash';
    const payLabel = PAYMENT_LABELS[item.paymentMethod] || item.paymentMethod;

    return (
      <Button
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        marginBottom="$2"
        borderWidth={1}
        borderColor="#333"
        onPress={() => setShowReceiptDetail(item)}
        pressStyle={{ backgroundColor: '#1a1a3e' }}
      >
        <XStack justifyContent="space-between" alignItems="center" width="100%">
          <XStack alignItems="center" gap="$3" flex={1}>
            <YStack
              width={36}
              height={36}
              borderRadius={8}
              backgroundColor={item.isPrinted ? '#27ae6022' : '#e74c3c22'}
              alignItems="center"
              justifyContent="center"
            >
              <Ionicons
                name={item.isPrinted ? 'receipt' : 'receipt-outline'}
                size={16}
                color={item.isPrinted ? '#27ae60' : '#e74c3c'}
              />
            </YStack>
            <YStack flex={1}>
              <XStack alignItems="center" gap="$2">
                <Text color="white" fontSize={13} fontWeight="600">{item.orderNumber}</Text>
                <XStack alignItems="center" gap={3}>
                  <Ionicons name={payIcon} size={10} color="#888" />
                  <Text color="#888" fontSize={10}>{payLabel}</Text>
                </XStack>
              </XStack>
              <XStack alignItems="center" gap="$2">
                <Text color="#666" fontSize={11}>{time}</Text>
                <Text color="#555" fontSize={10}>·</Text>
                <Text color="#666" fontSize={11}>{item.cashierName}</Text>
                <Text color="#555" fontSize={10}>·</Text>
                <Text color="#666" fontSize={11}>{item.items.length} atik</Text>
              </XStack>
            </YStack>
          </XStack>
          <Text color="#27ae60" fontSize={14} fontWeight="bold">{item.total.toLocaleString()} HTG</Text>
        </XStack>
      </Button>
    );
  };

  const renderExpense = ({ item }: { item: Expense }) => {
    const dateStr = new Date(item.date).toLocaleDateString('fr-HT', { day: 'numeric', month: 'short' });
    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        marginBottom="$2"
        borderWidth={1}
        borderColor="#333"
      >
        <XStack justifyContent="space-between" alignItems="center">
          <XStack alignItems="center" gap="$3" flex={1}>
            <YStack
              width={36}
              height={36}
              borderRadius={8}
              backgroundColor="#e74c3c22"
              alignItems="center"
              justifyContent="center"
            >
              <Ionicons name="arrow-down-circle" size={16} color="#e74c3c" />
            </YStack>
            <YStack flex={1}>
              <Text color="white" fontSize={13} fontWeight="600">{item.description}</Text>
              <XStack gap="$2" alignItems="center">
                <YStack
                  backgroundColor="#e9456011"
                  paddingHorizontal="$2"
                  paddingVertical={1}
                  borderRadius="$1"
                >
                  <Text color="#e94560" fontSize={9}>
                    {EXPENSE_CATEGORY_LABELS[item.category]}
                  </Text>
                </YStack>
                <Text color="#666" fontSize={11}>{dateStr}</Text>
              </XStack>
            </YStack>
          </XStack>
          <Text color="#e74c3c" fontSize={14} fontWeight="bold">-{item.amount.toLocaleString()} HTG</Text>
        </XStack>
      </Card>
    );
  };

  return (
    <YStack flex={1}>
      {/* View Mode Toggle */}
      <XStack padding="$3" gap="$2">
        <Button
          flex={1}
          backgroundColor={viewMode === 'receipts' ? '#3498db22' : '#1a1a2e'}
          borderColor={viewMode === 'receipts' ? '#3498db' : '#333'}
          borderWidth={1}
          borderRadius="$2"
          onPress={() => setViewMode('receipts')}
          pressStyle={{ opacity: 0.8 }}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="receipt" size={16} color={viewMode === 'receipts' ? '#3498db' : '#888'} />
            <Text
              color={viewMode === 'receipts' ? '#3498db' : '#888'}
              fontWeight={viewMode === 'receipts' ? 'bold' : '400'}
            >
              Resi
            </Text>
          </XStack>
        </Button>
        <Button
          flex={1}
          backgroundColor={viewMode === 'expenses' ? '#e74c3c22' : '#1a1a2e'}
          borderColor={viewMode === 'expenses' ? '#e74c3c' : '#333'}
          borderWidth={1}
          borderRadius="$2"
          onPress={() => setViewMode('expenses')}
          pressStyle={{ opacity: 0.8 }}
        >
          <XStack alignItems="center" gap="$2">
            <Ionicons name="trending-down" size={16} color={viewMode === 'expenses' ? '#e74c3c' : '#888'} />
            <Text
              color={viewMode === 'expenses' ? '#e74c3c' : '#888'}
              fontWeight={viewMode === 'expenses' ? 'bold' : '400'}
            >
              Depans
            </Text>
          </XStack>
        </Button>
      </XStack>

      {viewMode === 'receipts' ? (
        <YStack flex={1}>
          {/* Date Navigator */}
          <XStack paddingHorizontal="$3" justifyContent="space-between" alignItems="center" marginBottom="$2">
            <Button size="$3" circular backgroundColor="#1a1a2e" borderColor="#333" borderWidth={1} onPress={() => changeDate(-1)}>
              <Ionicons name="chevron-back" size={16} color="white" />
            </Button>
            <YStack alignItems="center">
              <Text color="white" fontSize={14} fontWeight="600">{formatDate(filterDate)}</Text>
              <Text color="#888" fontSize={11}>{receiptStats.count} resi</Text>
            </YStack>
            <Button size="$3" circular backgroundColor="#1a1a2e" borderColor="#333" borderWidth={1} onPress={() => changeDate(1)}>
              <Ionicons name="chevron-forward" size={16} color="white" />
            </Button>
          </XStack>

          {/* Receipt Stats */}
          <XStack paddingHorizontal="$3" gap="$2" marginBottom="$3">
            <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" borderColor="#333" borderWidth={1}>
              <Text color="#888" fontSize={9}>Total</Text>
              <Text color="#27ae60" fontSize={13} fontWeight="bold">{receiptStats.total.toLocaleString()}</Text>
            </Card>
            <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" borderColor="#333" borderWidth={1}>
              <Text color="#888" fontSize={9}>Kach</Text>
              <Text color="white" fontSize={13} fontWeight="600">{receiptStats.cashTotal.toLocaleString()}</Text>
            </Card>
            <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" borderColor="#333" borderWidth={1}>
              <Text color="#888" fontSize={9}>Kat</Text>
              <Text color="white" fontSize={13} fontWeight="600">{receiptStats.cardTotal.toLocaleString()}</Text>
            </Card>
            <Card flex={1} backgroundColor="#1a1a2e" borderRadius="$2" padding="$2" borderColor="#333" borderWidth={1}>
              <Text color="#888" fontSize={9}>Mobil</Text>
              <Text color="white" fontSize={13} fontWeight="600">{receiptStats.mobileTotal.toLocaleString()}</Text>
            </Card>
          </XStack>

          {/* Receipt List */}
          <FlatList
            data={filteredReceipts}
            keyExtractor={(item) => item.id}
            renderItem={renderReceipt}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 80 }}
            ListEmptyComponent={
              <YStack alignItems="center" paddingVertical="$8">
                <Ionicons name="receipt-outline" size={48} color="#333" />
                <Text color="#555" marginTop="$2">Pa gen resi pou dat sa a</Text>
              </YStack>
            }
          />
        </YStack>
      ) : (
        <YStack flex={1}>
          {/* Expense Summary */}
          <XStack paddingHorizontal="$3" justifyContent="space-between" alignItems="center" marginBottom="$3">
            <YStack>
              <Text color="#888" fontSize={12}>Total Depans</Text>
              <Text color="#e74c3c" fontSize={18} fontWeight="bold">{totalExpenses.toLocaleString()} HTG</Text>
            </YStack>
            <Button
              size="$3"
              backgroundColor="#e94560"
              borderRadius="$2"
              onPress={() => setShowExpenseModal(true)}
              icon={<Ionicons name="add-circle" size={16} color="white" />}
              pressStyle={{ backgroundColor: '#d63851' }}
            >
              <Text color="white" fontSize={12} fontWeight="bold">Ajoute Depans</Text>
            </Button>
          </XStack>

          {/* Expense List */}
          <FlatList
            data={expenses}
            keyExtractor={(item) => item.id}
            renderItem={renderExpense}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 80 }}
            ListEmptyComponent={
              <YStack alignItems="center" paddingVertical="$8">
                <Ionicons name="wallet-outline" size={48} color="#333" />
                <Text color="#555" marginTop="$2">Pa gen depans</Text>
              </YStack>
            }
          />
        </YStack>
      )}

      {/* Receipt Detail Modal */}
      <Modal
        visible={!!showReceiptDetail}
        animationType="slide"
        transparent
        onRequestClose={() => setShowReceiptDetail(null)}
      >
        <YStack flex={1} backgroundColor="rgba(0,0,0,0.85)" justifyContent="flex-end">
          <YStack backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20} padding="$4" maxHeight="80%">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$4">
              <H4 color="white" fontSize={18}>Detay Resi</H4>
              <Button size="$3" circular backgroundColor="#333" onPress={() => setShowReceiptDetail(null)}>
                <Ionicons name="close" size={20} color="white" />
              </Button>
            </XStack>

            {showReceiptDetail && (
              <YStack gap="$3">
                <XStack justifyContent="space-between">
                  <Text color="#888">Nimewo</Text>
                  <Text color="white" fontWeight="600">{showReceiptDetail.orderNumber}</Text>
                </XStack>
                <XStack justifyContent="space-between">
                  <Text color="#888">Dat</Text>
                  <Text color="white">
                    {new Date(showReceiptDetail.createdAt).toLocaleDateString('fr-HT')} {new Date(showReceiptDetail.createdAt).toLocaleTimeString('fr-HT', { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </XStack>
                <XStack justifyContent="space-between">
                  <Text color="#888">Kesye</Text>
                  <Text color="white">{showReceiptDetail.cashierName}</Text>
                </XStack>
                <XStack justifyContent="space-between">
                  <Text color="#888">Peyman</Text>
                  <Text color="white">{PAYMENT_LABELS[showReceiptDetail.paymentMethod] || showReceiptDetail.paymentMethod}</Text>
                </XStack>

                {/* Items */}
                <YStack borderTopWidth={1} borderTopColor="#333" paddingTop="$3" gap="$2">
                  <Text color="#aaa" fontSize={12} fontWeight="600">ATIK YO</Text>
                  {showReceiptDetail.items.map((item, i) => (
                    <XStack key={i} justifyContent="space-between" alignItems="center">
                      <Text color="white" fontSize={13} flex={1}>{item.name}</Text>
                      <Text color="#888" fontSize={12}>{item.quantity} × {item.unitPrice}</Text>
                      <Text color="white" fontSize={13} fontWeight="600" width={80} textAlign="right">{item.total.toLocaleString()}</Text>
                    </XStack>
                  ))}
                </YStack>

                <YStack borderTopWidth={1} borderTopColor="#333" paddingTop="$3" gap="$1">
                  <XStack justifyContent="space-between">
                    <Text color="#888">Sous-total</Text>
                    <Text color="white">{showReceiptDetail.subtotal.toLocaleString()} HTG</Text>
                  </XStack>
                  <XStack justifyContent="space-between">
                    <Text color="#888">Taks</Text>
                    <Text color="white">{showReceiptDetail.tax.toLocaleString()} HTG</Text>
                  </XStack>
                  <XStack justifyContent="space-between" marginTop="$1">
                    <Text color="white" fontSize={16} fontWeight="bold">Total</Text>
                    <Text color="#27ae60" fontSize={16} fontWeight="bold">{showReceiptDetail.total.toLocaleString()} HTG</Text>
                  </XStack>
                </YStack>

                <XStack justifyContent="center" marginTop="$2">
                  <YStack
                    backgroundColor={showReceiptDetail.isPrinted ? '#27ae6022' : '#e74c3c22'}
                    paddingHorizontal="$3"
                    paddingVertical="$1"
                    borderRadius="$2"
                  >
                    <XStack alignItems="center" gap="$1">
                      <Ionicons
                        name={showReceiptDetail.isPrinted ? 'print' : 'print-outline'}
                        size={14}
                        color={showReceiptDetail.isPrinted ? '#27ae60' : '#e74c3c'}
                      />
                      <Text
                        color={showReceiptDetail.isPrinted ? '#27ae60' : '#e74c3c'}
                        fontSize={12}
                        fontWeight="600"
                      >
                        {showReceiptDetail.isPrinted ? 'Enprime' : 'Pa enprime'}
                      </Text>
                    </XStack>
                  </YStack>
                </XStack>
              </YStack>
            )}
          </YStack>
        </YStack>
      </Modal>

      {/* Add Expense Modal */}
      <Modal
        visible={showExpenseModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowExpenseModal(false)}
      >
        <YStack flex={1} backgroundColor="rgba(0,0,0,0.85)" paddingTop="$8">
          <YStack flex={1} backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20} padding="$4">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$4">
              <H4 color="white" fontSize={18}>Ajoute Depans</H4>
              <Button size="$3" circular backgroundColor="#333" onPress={() => setShowExpenseModal(false)}>
                <Ionicons name="close" size={20} color="white" />
              </Button>
            </XStack>

            <FlatList
              data={[1]}
              keyExtractor={() => 'form'}
              renderItem={() => (
                <YStack gap="$3">
                  {/* Amount */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Montan (HTG) *</Text>
                    <Input
                      value={expAmount}
                      onChangeText={setExpAmount}
                      placeholder="0"
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                      keyboardType="numeric"
                      fontSize={18}
                    />
                  </YStack>

                  {/* Category */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$2">Kategori *</Text>
                    <XStack flexWrap="wrap" gap="$2">
                      {(Object.keys(EXPENSE_CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
                        <Button
                          key={cat}
                          size="$3"
                          backgroundColor={expCategory === cat ? '#e9456022' : '#1a1a2e'}
                          borderColor={expCategory === cat ? '#e94560' : '#333'}
                          borderWidth={1}
                          borderRadius="$2"
                          onPress={() => setExpCategory(cat)}
                        >
                          <Text
                            color={expCategory === cat ? '#e94560' : '#888'}
                            fontSize={12}
                            fontWeight={expCategory === cat ? 'bold' : '400'}
                          >
                            {EXPENSE_CATEGORY_LABELS[cat]}
                          </Text>
                        </Button>
                      ))}
                    </XStack>
                  </YStack>

                  {/* Description */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Deskripsyon *</Text>
                    <Input
                      value={expDescription}
                      onChangeText={setExpDescription}
                      placeholder="Ki sa ou depanse lajan an pou..."
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                      multiline
                      numberOfLines={3}
                      height={80}
                      textAlignVertical="top"
                    />
                  </YStack>

                  {/* Save */}
                  <Button
                    backgroundColor="#e94560"
                    color="white"
                    fontWeight="bold"
                    height={50}
                    borderRadius="$3"
                    onPress={handleAddExpense}
                    disabled={!expAmount || !expDescription.trim()}
                    opacity={!expAmount || !expDescription.trim() ? 0.5 : 1}
                    pressStyle={{ backgroundColor: '#d63851' }}
                    marginTop="$2"
                  >
                    <Text color="white" fontWeight="bold">Anrejistre Depans</Text>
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
