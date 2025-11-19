import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { X, MapPin, Calendar, Users } from 'lucide-react-native';

interface SearchModalProps {
  visible?: boolean;
  onClose?: () => void;
  onSearch?: (location: string, dates: string, guests: number) => void;
}

export default function SearchModal({
  visible = false,
  onClose = () => {},
  onSearch = () => {},
}: SearchModalProps) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    const dates = checkIn && checkOut ? `${checkIn} - ${checkOut}` : 'Flexible';
    onSearch(location || 'Anywhere', dates, guests);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-200">
          <TouchableOpacity onPress={onClose} className="p-2">
            <X size={24} color="#222" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-gray-900">Search</Text>
          <View className="w-10" />
        </View>

        <ScrollView className="flex-1 px-4 py-6">
          {/* Location */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-gray-900 mb-3">
              Where
            </Text>
            <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3">
              <MapPin size={20} color="#666" />
              <TextInput
                placeholder="Search destinations"
                value={location}
                onChangeText={setLocation}
                className="flex-1 ml-3 text-base text-gray-900"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Check-in Date */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-gray-900 mb-3">
              Check in
            </Text>
            <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3">
              <Calendar size={20} color="#666" />
              <TextInput
                placeholder="Add date"
                value={checkIn}
                onChangeText={setCheckIn}
                className="flex-1 ml-3 text-base text-gray-900"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Check-out Date */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-gray-900 mb-3">
              Check out
            </Text>
            <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3">
              <Calendar size={20} color="#666" />
              <TextInput
                placeholder="Add date"
                value={checkOut}
                onChangeText={setCheckOut}
                className="flex-1 ml-3 text-base text-gray-900"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Guests */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-gray-900 mb-3">
              Who
            </Text>
            <View className="flex-row items-center justify-between border border-gray-300 rounded-xl px-4 py-3">
              <View className="flex-row items-center flex-1">
                <Users size={20} color="#666" />
                <Text className="ml-3 text-base text-gray-900">
                  {guests} {guests === 1 ? 'guest' : 'guests'}
                </Text>
              </View>
              <View className="flex-row items-center">
                <TouchableOpacity
                  onPress={() => setGuests(Math.max(1, guests - 1))}
                  className="w-8 h-8 items-center justify-center border border-gray-300 rounded-full"
                >
                  <Text className="text-lg text-gray-700">−</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setGuests(guests + 1)}
                  className="w-8 h-8 items-center justify-center border border-gray-300 rounded-full ml-3"
                >
                  <Text className="text-lg text-gray-700">+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Search Button */}
        <View className="px-4 py-4 border-t border-gray-200">
          <TouchableOpacity
            onPress={handleSearch}
            className="bg-pink-600 rounded-xl py-4 items-center"
            activeOpacity={0.8}
          >
            <Text className="text-white text-base font-semibold">Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
