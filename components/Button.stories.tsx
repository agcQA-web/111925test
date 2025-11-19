import React from 'react';
import { View } from 'react-native';
import Button from '@/components/Button';
import { Heart, Search, Check, ArrowRight } from 'lucide-react-native';

export default {
  title: 'Button',
  component: Button,
};

// Story 1: Variants
export const Variants = () => (
  <View className="p-6 bg-white gap-4">
    <Button title="Primary Button" variant="primary" />
    <Button title="Secondary Button" variant="secondary" />
    <Button title="Outline Button" variant="outline" />
  </View>
);

// Story 2: Sizes
export const Sizes = () => (
  <View className="p-6 bg-white gap-4">
    <Button title="Small Button" size="small" variant="primary" />
    <Button title="Medium Button" size="medium" variant="primary" />
    <Button title="Large Button" size="large" variant="primary" />
  </View>
);

// Story 3: With Icons
export const WithIcons = () => (
  <View className="p-6 bg-white gap-4">
    <Button 
      title="Favorite" 
      icon={<Heart size={20} color="#fff" />} 
      iconPosition="left"
      variant="primary"
    />
    <Button 
      title="Search" 
      icon={<Search size={20} color="#fff" />} 
      iconPosition="left"
      variant="secondary"
    />
    <Button 
      title="Continue" 
      icon={<ArrowRight size={20} color="#fff" />} 
      iconPosition="right"
      variant="primary"
    />
    <Button 
      title="Confirm" 
      icon={<Check size={20} color="#666" />} 
      iconPosition="left"
      variant="outline"
    />
  </View>
);

// Story 4: States
export const States = () => (
  <View className="p-6 bg-white gap-4">
    <Button title="Normal Button" variant="primary" />
    <Button title="Disabled Button" variant="primary" disabled />
    <Button title="Loading Button" variant="primary" loading />
    <Button title="Full Width Button" variant="primary" fullWidth />
  </View>
);
