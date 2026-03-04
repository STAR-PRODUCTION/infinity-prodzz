// ============================================================
// APT Admin - Staff Tab
// Jesyon pèsonèl: Ajoute/modifye anplwaye ak wòl yo
// ============================================================

import React, { useState } from 'react';
import { FlatList, Modal, Alert } from 'react-native';
import { YStack, XStack, Text, Card, H4, Button, Input } from 'tamagui';
import { Ionicons } from '@expo/vector-icons';
import { STAFF_ROLE_LABELS } from '@apt/config';
import type { Staff, StaffRole } from '@apt/types';

interface StaffTabProps {
  businessId: string;
  staff: Staff[];
}

const ROLE_COLORS: Record<StaffRole, string> = {
  admin: '#e94560',
  cashier: '#3498db',
  cook: '#f39c12',
  waiter: '#27ae60',
};

const ROLE_ICONS: Record<StaffRole, keyof typeof Ionicons.glyphMap> = {
  admin: 'shield',
  cashier: 'calculator',
  cook: 'flame',
  waiter: 'walk',
};

export function StaffTab({ businessId, staff: initialStaff }: StaffTabProps) {
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  // Form state
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRole, setFormRole] = useState<StaffRole>('waiter');

  const resetForm = () => {
    setFormFirstName('');
    setFormLastName('');
    setFormEmail('');
    setFormPhone('');
    setFormRole('waiter');
    setEditingStaff(null);
  };

  const openAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const openEdit = (member: Staff) => {
    setEditingStaff(member);
    setFormFirstName(member.firstName);
    setFormLastName(member.lastName);
    setFormEmail(member.email);
    setFormPhone(member.phone || '');
    setFormRole(member.role);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formFirstName.trim() || !formLastName.trim() || !formEmail.trim()) return;

    const memberData: Staff = {
      id: editingStaff?.id || `st-${Date.now()}`,
      businessId,
      firstName: formFirstName.trim(),
      lastName: formLastName.trim(),
      email: formEmail.trim(),
      phone: formPhone.trim() || undefined,
      role: formRole,
      isActive: true,
      createdAt: editingStaff?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    if (editingStaff) {
      setStaff(staff.map((s) => (s.id === editingStaff.id ? memberData : s)));
    } else {
      setStaff([memberData, ...staff]);
    }

    setShowModal(false);
    resetForm();
  };

  const toggleActive = (member: Staff) => {
    setStaff(staff.map((s) =>
      s.id === member.id ? { ...s, isActive: !s.isActive } : s
    ));
  };

  const handleDelete = (member: Staff) => {
    Alert.alert(
      'Efase Anplwaye',
      `Èske w sèten w vle efase "${member.firstName} ${member.lastName}"?`,
      [
        { text: 'Anile', style: 'cancel' },
        { text: 'Efase', style: 'destructive', onPress: () => setStaff(staff.filter((s) => s.id !== member.id)) },
      ]
    );
  };

  // Group by role
  const groupedByRole = staff.reduce<Record<string, Staff[]>>((acc, s) => {
    if (!acc[s.role]) acc[s.role] = [];
    acc[s.role].push(s);
    return acc;
  }, {});

  const renderMember = ({ item }: { item: Staff }) => {
    const roleColor = ROLE_COLORS[item.role];
    const roleIcon = ROLE_ICONS[item.role];

    return (
      <Card
        backgroundColor="#1a1a2e"
        borderRadius="$3"
        padding="$3"
        marginBottom="$2"
        borderWidth={1}
        borderColor={!item.isActive ? '#e74c3c44' : '#333'}
        opacity={item.isActive ? 1 : 0.6}
      >
        <XStack justifyContent="space-between" alignItems="center">
          <XStack alignItems="center" gap="$3" flex={1}>
            {/* Avatar */}
            <YStack
              width={40}
              height={40}
              borderRadius={20}
              backgroundColor={`${roleColor}22`}
              alignItems="center"
              justifyContent="center"
            >
              <Ionicons name={roleIcon} size={18} color={roleColor} />
            </YStack>

            {/* Info */}
            <YStack flex={1}>
              <XStack alignItems="center" gap="$2">
                <Text color="white" fontSize={14} fontWeight="600">
                  {item.firstName} {item.lastName}
                </Text>
                {!item.isActive && (
                  <YStack backgroundColor="#e74c3c22" paddingHorizontal="$1" paddingVertical={1} borderRadius="$1">
                    <Text color="#e74c3c" fontSize={8} fontWeight="bold">INAKTIF</Text>
                  </YStack>
                )}
              </XStack>
              <XStack alignItems="center" gap="$2">
                <YStack
                  backgroundColor={`${roleColor}22`}
                  paddingHorizontal="$2"
                  paddingVertical={2}
                  borderRadius="$1"
                >
                  <Text color={roleColor} fontSize={10} fontWeight="600">
                    {STAFF_ROLE_LABELS[item.role]}
                  </Text>
                </YStack>
                <Text color="#666" fontSize={11}>{item.email}</Text>
              </XStack>
              {item.phone && (
                <Text color="#555" fontSize={11} marginTop={2}>{item.phone}</Text>
              )}
            </YStack>
          </XStack>

          {/* Actions */}
          <XStack gap="$1">
            <Button
              size="$2"
              circular
              backgroundColor={item.isActive ? '#f39c1222' : '#27ae6022'}
              onPress={() => toggleActive(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons
                name={item.isActive ? 'pause' : 'play'}
                size={14}
                color={item.isActive ? '#f39c12' : '#27ae60'}
              />
            </Button>
            <Button
              size="$2"
              circular
              backgroundColor="#3498db22"
              onPress={() => openEdit(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons name="create" size={14} color="#3498db" />
            </Button>
            <Button
              size="$2"
              circular
              backgroundColor="#e74c3c22"
              onPress={() => handleDelete(item)}
              pressStyle={{ opacity: 0.7 }}
            >
              <Ionicons name="trash" size={14} color="#e74c3c" />
            </Button>
          </XStack>
        </XStack>

        {/* Admin warning */}
        {item.role === 'admin' && (
          <XStack
            marginTop="$2"
            paddingTop="$2"
            borderTopWidth={1}
            borderTopColor="#33333366"
            alignItems="center"
            gap="$1"
          >
            <Ionicons name="information-circle" size={12} color="#f39c12" />
            <Text color="#f39c1288" fontSize={10}>
              Admin ak aksè limite — ka wè rapò ak jere envantè sèlman
            </Text>
          </XStack>
        )}
      </Card>
    );
  };

  return (
    <YStack flex={1}>
      {/* Header */}
      <XStack paddingHorizontal="$3" paddingVertical="$3" justifyContent="space-between" alignItems="center">
        <YStack>
          <Text color="white" fontSize={14} fontWeight="600">{staff.length} Anplwaye</Text>
          <Text color="#888" fontSize={11}>
            {staff.filter((s) => s.isActive).length} aktif · {staff.filter((s) => !s.isActive).length} inaktif
          </Text>
        </YStack>
        <Button
          size="$3"
          backgroundColor="#e94560"
          borderRadius="$2"
          onPress={openAdd}
          icon={<Ionicons name="person-add" size={16} color="white" />}
          pressStyle={{ backgroundColor: '#d63851' }}
        >
          <Text color="white" fontSize={12} fontWeight="bold">Ajoute</Text>
        </Button>
      </XStack>

      {/* Role summary */}
      <XStack paddingHorizontal="$3" gap="$2" marginBottom="$2" flexWrap="wrap">
        {(Object.keys(ROLE_COLORS) as StaffRole[]).map((role) => {
          const count = groupedByRole[role]?.length || 0;
          return (
            <YStack
              key={role}
              backgroundColor={`${ROLE_COLORS[role]}11`}
              borderColor={`${ROLE_COLORS[role]}44`}
              borderWidth={1}
              borderRadius="$2"
              paddingHorizontal="$3"
              paddingVertical="$1"
            >
              <XStack alignItems="center" gap="$1">
                <Ionicons name={ROLE_ICONS[role]} size={12} color={ROLE_COLORS[role]} />
                <Text color={ROLE_COLORS[role]} fontSize={11} fontWeight="600">
                  {count} {STAFF_ROLE_LABELS[role]}
                </Text>
              </XStack>
            </YStack>
          );
        })}
      </XStack>

      {/* Staff List */}
      <FlatList
        data={staff}
        keyExtractor={(item) => item.id}
        renderItem={renderMember}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 80 }}
        ListEmptyComponent={
          <YStack alignItems="center" paddingVertical="$8">
            <Ionicons name="people-outline" size={48} color="#333" />
            <Text color="#555" marginTop="$2">Pa gen anplwaye</Text>
          </YStack>
        }
      />

      {/* Add/Edit Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent
        onRequestClose={() => { setShowModal(false); resetForm(); }}
      >
        <YStack flex={1} backgroundColor="rgba(0,0,0,0.85)" paddingTop="$8">
          <YStack flex={1} backgroundColor="#0a0a1a" borderTopLeftRadius={20} borderTopRightRadius={20} padding="$4">
            <XStack justifyContent="space-between" alignItems="center" marginBottom="$4">
              <H4 color="white" fontSize={18}>
                {editingStaff ? 'Modifye Anplwaye' : 'Nouvo Anplwaye'}
              </H4>
              <Button
                size="$3"
                circular
                backgroundColor="#333"
                onPress={() => { setShowModal(false); resetForm(); }}
              >
                <Ionicons name="close" size={20} color="white" />
              </Button>
            </XStack>

            <FlatList
              data={[1]}
              keyExtractor={() => 'form'}
              renderItem={() => (
                <YStack gap="$3">
                  {/* Names */}
                  <XStack gap="$2">
                    <YStack flex={1}>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Prenon *</Text>
                      <Input
                        value={formFirstName}
                        onChangeText={setFormFirstName}
                        placeholder="Ex: Marie"
                        placeholderTextColor="#555"
                        backgroundColor="#1a1a2e"
                        borderColor="#333"
                        color="white"
                      />
                    </YStack>
                    <YStack flex={1}>
                      <Text color="#aaa" fontSize={12} marginBottom="$1">Non *</Text>
                      <Input
                        value={formLastName}
                        onChangeText={setFormLastName}
                        placeholder="Ex: Joseph"
                        placeholderTextColor="#555"
                        backgroundColor="#1a1a2e"
                        borderColor="#333"
                        color="white"
                      />
                    </YStack>
                  </XStack>

                  {/* Email */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Imèl *</Text>
                    <Input
                      value={formEmail}
                      onChangeText={setFormEmail}
                      placeholder="ex@apt-system.com"
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </YStack>

                  {/* Phone */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$1">Telefòn</Text>
                    <Input
                      value={formPhone}
                      onChangeText={setFormPhone}
                      placeholder="+509 XXXX XXXX"
                      placeholderTextColor="#555"
                      backgroundColor="#1a1a2e"
                      borderColor="#333"
                      color="white"
                      keyboardType="phone-pad"
                    />
                  </YStack>

                  {/* Role */}
                  <YStack>
                    <Text color="#aaa" fontSize={12} marginBottom="$2">Wòl *</Text>
                    <YStack gap="$2">
                      {(Object.keys(ROLE_COLORS) as StaffRole[]).map((role) => {
                        const isSelected = formRole === role;
                        const color = ROLE_COLORS[role];
                        return (
                          <Button
                            key={role}
                            backgroundColor={isSelected ? `${color}22` : '#1a1a2e'}
                            borderColor={isSelected ? color : '#333'}
                            borderWidth={isSelected ? 2 : 1}
                            borderRadius="$3"
                            height={48}
                            justifyContent="flex-start"
                            paddingHorizontal="$3"
                            onPress={() => setFormRole(role)}
                          >
                            <XStack alignItems="center" gap="$3" width="100%">
                              <Ionicons name={ROLE_ICONS[role]} size={18} color={color} />
                              <YStack flex={1}>
                                <Text
                                  color={isSelected ? 'white' : '#aaa'}
                                  fontSize={14}
                                  fontWeight={isSelected ? 'bold' : '400'}
                                >
                                  {STAFF_ROLE_LABELS[role]}
                                </Text>
                                {role === 'admin' && (
                                  <Text color="#666" fontSize={10}>Aksè limite — rapò + envantè</Text>
                                )}
                              </YStack>
                              {isSelected && (
                                <Ionicons name="checkmark-circle" size={18} color={color} />
                              )}
                            </XStack>
                          </Button>
                        );
                      })}
                    </YStack>
                  </YStack>

                  {/* Save */}
                  <Button
                    backgroundColor="#e94560"
                    color="white"
                    fontWeight="bold"
                    height={50}
                    borderRadius="$3"
                    onPress={handleSave}
                    disabled={!formFirstName.trim() || !formLastName.trim() || !formEmail.trim()}
                    opacity={!formFirstName.trim() || !formLastName.trim() || !formEmail.trim() ? 0.5 : 1}
                    pressStyle={{ backgroundColor: '#d63851' }}
                    marginTop="$2"
                  >
                    <Text color="white" fontWeight="bold">
                      {editingStaff ? 'Modifye' : 'Anrejistre'}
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
