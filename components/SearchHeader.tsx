import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Search } from 'lucide-react-native';

interface SearchHeaderProps {
  onPress?: () => void;
}

export default function SearchHeader({ onPress = () => {} }: SearchHeaderProps) {
  return (
    <View className="bg-white border-b border-gray-200 px-4 py-3" style={{ 
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 3,
    }}>
      <TouchableOpacity
        onPress={onPress}
        className="flex-row items-center bg-white border border-gray-300 rounded-full px-4 py-3"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2,
        }}
        activeOpacity={0.7}
      >
        <Search size={20} color="#222" strokeWidth={2.5} />
        <View className="ml-3 flex-1">
          <Text className="text-sm font-semibold text-gray-900">Where to?</Text>
          <Text className="text-xs text-gray-500 mt-0.5">
            Anywhere · Any week · Add guests
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
