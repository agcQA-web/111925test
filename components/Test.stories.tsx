import React from 'react';
import { View } from 'react-native';
import Test from '@/components/Test';

export default {
  title: 'Test',
  component: Test,
};

// Story 1: Default
export const Default = () => (
  <View className="p-6 bg-white">
    <Test width={177} height={159} items={['Text', 'Text', 'Text']} />
  </View>
);

// Story 2: Custom Size
export const CustomSize = () => (
  <View className="p-6 bg-white">
    <Test width={300} height={200} items={['Item 1', 'Item 2', 'Item 3']} />
  </View>
);

// Story 3: Many Items
export const ManyItems = () => (
  <View className="p-6 bg-white">
    <Test 
      width={177} 
      height={300} 
      items={['First Item', 'Second Item', 'Third Item', 'Fourth Item', 'Fifth Item']} 
    />
  </View>
);
