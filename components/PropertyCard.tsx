import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Heart, Star } from 'lucide-react-native';
import { Property } from '@/types/property';
import ImageCarousel from './ImageCarousel';

interface PropertyCardProps {
  property?: Property;
  onPress?: () => void;
  onFavoriteToggle?: () => void;
}

const defaultProperty: Property = {
  id: '1',
  title: 'Beautiful Property',
  location: 'Location',
  pricePerNight: 100,
  rating: 4.5,
  reviewCount: 10,
  images: ['https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80'],
  isFavorite: false,
  category: 'All',
};

export default function PropertyCard({
  property = defaultProperty,
  onPress = () => {},
  onFavoriteToggle = () => {},
}: PropertyCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className="mb-8 px-4"
    >
      <View className="relative">
        <ImageCarousel images={property.images} />
        
        {/* Favorite Button */}
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            onFavoriteToggle();
          }}
          className="absolute top-3 right-3 w-8 h-8 items-center justify-center"
          activeOpacity={0.7}
        >
          <Heart
            size={24}
            color={property.isFavorite ? '#FF385C' : '#fff'}
            fill={property.isFavorite ? '#FF385C' : 'transparent'}
            strokeWidth={2}
          />
        </TouchableOpacity>
      </View>

      {/* Property Details */}
      <View className="mt-3">
        <View className="flex-row justify-between items-start">
          <View className="flex-1 mr-2">
            <Text className="text-base font-semibold text-gray-900" numberOfLines={1}>
              {property.title}
            </Text>
            <Text className="text-sm text-gray-600 mt-0.5" numberOfLines={1}>
              {property.location}
            </Text>
          </View>
          
          <View className="flex-row items-center">
            <Star size={14} color="#222" fill="#222" />
            <Text className="text-sm font-medium text-gray-900 ml-1">
              {property.rating.toFixed(2)}
            </Text>
            <Text className="text-sm text-gray-600 ml-1">
              ({property.reviewCount})
            </Text>
          </View>
        </View>

        <View className="flex-row items-baseline mt-2">
          <Text className="text-base font-semibold text-gray-900">
            ${property.pricePerNight}
          </Text>
          <Text className="text-sm text-gray-600 ml-1">night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
