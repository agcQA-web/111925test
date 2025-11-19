import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Heart, MapPin, Star, Users, Home, Wifi, Car, Coffee } from 'lucide-react-native';
import ImageCarousel from '@/components/ImageCarousel';
import type { Property } from '@/types/property';

interface PropertyDeepDiveProps {
  property?: Property;
  onClose?: () => void;
  onBookPress?: () => void;
}

const { width: screenWidth } = Dimensions.get('window');

export default function PropertyDeepDive({
  property = {
    id: '1',
    title: 'Luxury Beachfront Villa',
    location: 'Malibu, California',
    pricePerNight: 450,
    rating: 4.9,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    ],
    isFavorite: false,
    category: 'Beachfront',
  },
  onClose = () => {},
  onBookPress = () => {},
}: PropertyDeepDiveProps) {
  const [isFavorite, setIsFavorite] = useState(property.isFavorite);

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View className="relative">
          <ImageCarousel images={property.images} height={300} />
          
          {/* Favorite Button */}
          <TouchableOpacity
            onPress={() => setIsFavorite(!isFavorite)}
            className="absolute top-12 right-4 w-10 h-10 bg-white rounded-full items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Heart
              size={20}
              color={isFavorite ? '#EC4899' : '#666'}
              fill={isFavorite ? '#EC4899' : 'transparent'}
            />
          </TouchableOpacity>

          {/* Close Button */}
          <TouchableOpacity
            onPress={onClose}
            className="absolute top-12 left-4 w-10 h-10 bg-white rounded-full items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text className="text-xl text-gray-700">×</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View className="px-4 py-5">
          {/* Title and Location */}
          <View className="mb-4">
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              {property.title}
            </Text>
            <View className="flex-row items-center">
              <MapPin size={16} color="#666" />
              <Text className="text-base text-gray-600 ml-1">
                {property.location}
              </Text>
            </View>
          </View>

          {/* Rating */}
          <View className="flex-row items-center mb-6">
            <Star size={16} color="#FCD34D" fill="#FCD34D" />
            <Text className="text-base font-semibold text-gray-900 ml-1">
              {property.rating}
            </Text>
            <Text className="text-base text-gray-600 ml-1">
              ({property.reviewCount} reviews)
            </Text>
          </View>

          {/* Divider */}
          <View className="border-t border-gray-200 mb-6" />

          {/* Property Details */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Property Details
            </Text>
            <View className="flex-row flex-wrap">
              <View className="w-1/2 flex-row items-center mb-3">
                <Users size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">4 guests</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Home size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">2 bedrooms</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Home size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">2 bathrooms</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Home size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">1,200 sq ft</Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="border-t border-gray-200 mb-6" />

          {/* Amenities */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Amenities
            </Text>
            <View className="flex-row flex-wrap">
              <View className="w-1/2 flex-row items-center mb-3">
                <Wifi size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">WiFi</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Car size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">Free parking</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Coffee size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">Kitchen</Text>
              </View>
              <View className="w-1/2 flex-row items-center mb-3">
                <Home size={20} color="#666" />
                <Text className="text-base text-gray-700 ml-2">Pool</Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="border-t border-gray-200 mb-6" />

          {/* Description */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              About this place
            </Text>
            <Text className="text-base text-gray-700 leading-6">
              Experience luxury living in this stunning beachfront villa. Wake up to breathtaking ocean views, 
              enjoy direct beach access, and relax in the spacious outdoor area. Perfect for families or groups 
              looking for an unforgettable coastal getaway.
            </Text>
          </View>

          {/* Divider */}
          <View className="border-t border-gray-200 mb-6" />

          {/* Host Info */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Hosted by Sarah
            </Text>
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-gray-300 rounded-full items-center justify-center">
                <Text className="text-lg font-semibold text-gray-700">S</Text>
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-base text-gray-700">Superhost</Text>
                <Text className="text-sm text-gray-500">Joined in 2019</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View 
        className="border-t border-gray-200 px-4 py-4 bg-white"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-xl font-bold text-gray-900">
              ${property.pricePerNight}
              <Text className="text-base font-normal text-gray-600"> / night</Text>
            </Text>
          </View>
          <TouchableOpacity
            onPress={onBookPress}
            className="bg-pink-600 rounded-xl px-8 py-3"
            activeOpacity={0.8}
          >
            <Text className="text-base font-semibold text-white">
              Reserve
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}