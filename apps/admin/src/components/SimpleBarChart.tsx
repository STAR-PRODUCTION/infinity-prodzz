// ============================================================
// APT Admin - SimpleBarChart Component
// Yon chart senp fèt ak Tamagui Views
// ============================================================

import React from 'react';
import { YStack, XStack, Text } from 'tamagui';

interface DataPoint {
  label: string;
  value: number;
}

interface SimpleBarChartProps {
  data: DataPoint[];
  height?: number;
  barColor?: string;
  title?: string;
  formatValue?: (v: number) => string;
}

export function SimpleBarChart({
  data,
  height = 180,
  barColor = '#e94560',
  title,
  formatValue = (v) => String(v),
}: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <YStack>
      {title && (
        <Text fontSize={14} fontWeight="bold" color="$color" marginBottom="$2">
          {title}
        </Text>
      )}

      <XStack height={height} alignItems="flex-end" gap={4} paddingBottom="$5">
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * (height - 40);
          return (
            <YStack key={index} flex={1} alignItems="center" justifyContent="flex-end">
              {/* Value label */}
              <Text
                fontSize={8}
                color="$colorSubtle"
                marginBottom={2}
                numberOfLines={1}
              >
                {item.value > 0 ? formatValue(item.value) : ''}
              </Text>

              {/* Bar */}
              <YStack
                width="80%"
                height={Math.max(barHeight, 2)}
                backgroundColor={barColor}
                borderTopLeftRadius={3}
                borderTopRightRadius={3}
                opacity={0.85 + (item.value / maxValue) * 0.15}
              />

              {/* Label */}
              <Text
                fontSize={9}
                color="$colorSubtle"
                marginTop={4}
                textAlign="center"
                numberOfLines={1}
              >
                {item.label}
              </Text>
            </YStack>
          );
        })}
      </XStack>
    </YStack>
  );
}
