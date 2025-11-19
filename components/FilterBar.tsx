import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { FilterCategory } from '@/types/property';

interface FilterBarProps {
  categories?: FilterCategory[];
  activeCategory?: FilterCategory;
  onCategorySelect?: (category: FilterCategory) => void;
}

const defaultCategories: FilterCategory[] = [
  'All',
  'Beachfront',
  'Cabins',
  'Trending',
  'Countryside',
  'Amazing Views',
  'Lakefront',
];

export default function FilterBar({
  categories = defaultCategories,
  activeCategory = 'All',
  onCategorySelect = () => {},
}: FilterBarProps) {
  return (
    <View className="bg-white border-b border-gray-200">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <TouchableOpacity
              key={category}
              onPress={() => onCategorySelect(category)}
              className={`mr-3 px-4 py-2 rounded-full border ${
                isActive
                  ? 'bg-gray-900 border-gray-900'
                  : 'bg-white border-gray-300'
              }`}
              activeOpacity={0.7}
            >
              <Text
                className={`text-sm font-medium ${
                  isActive ? 'text-white' : 'text-gray-700'
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
