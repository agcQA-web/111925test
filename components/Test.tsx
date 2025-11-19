import React from 'react';
import { View, Text } from 'react-native';

interface TestProps {
  width?: number;
  height?: number;
  items?: string[];
  className?: string;
}

export default function Test({
  width = 177,
  height = 159,
  items = ['Text', 'Text', 'Text'],
  className = '',
}: TestProps) {
  return (
    <div className={`w-[${width}px] h-[${height}px] ${className}`}>
      {items.map((item, index) => (
        <View key={index} className="h-[40px] text-white">
          <Text className="text-white">{item}</Text>
        </View>
      ))}
    </div>
  );
}
