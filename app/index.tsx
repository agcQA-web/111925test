import React, { useState, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SearchHeader from '@/components/SearchHeader';
import FilterBar from '@/components/FilterBar';
import PropertyCard from '@/components/PropertyCard';
import SearchModal from '@/components/SearchModal';
import { Property, FilterCategory } from '@/types/property';
import { mockProperties } from '@/data/mockProperties';

export default function HomeScreen() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);

  const filteredProperties = properties.filter((property) =>
    activeCategory === 'All' ? true : property.category === activeCategory
  );

  const handleCategorySelect = (category: FilterCategory) => {
    setActiveCategory(category);
  };

  const handleFavoriteToggle = (propertyId: string) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === propertyId
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  const handlePropertyPress = (property: Property) => {
    Alert.alert(
      property.title,
      `${property.location}\n$${property.pricePerNight} per night\n⭐ ${property.rating} (${property.reviewCount} reviews)`,
      [{ text: 'OK' }]
    );
  };

  const handleSearch = (location: string, dates: string, guests: number) => {
    Alert.alert(
      'Search Applied',
      `Location: ${location}\nDates: ${dates}\nGuests: ${guests}`,
      [{ text: 'OK' }]
    );
  };

  const loadMoreProperties = useCallback(() => {
    if (isLoading) return;

    setIsLoading(true);
    // Simulate loading more properties
    setTimeout(() => {
      const newProperties = mockProperties.map((prop) => ({
        ...prop,
        id: `${prop.id}-page${page}`,
      }));
      setProperties((prev) => [...prev, ...newProperties]);
      setPage((prev) => prev + 1);
      setIsLoading(false);
    }, 1000);
  }, [isLoading, page]);

  const renderFooter = () => {
    if (!isLoading) return null;
    return (
      <View className="py-6">
        <ActivityIndicator size="large" color="#FF385C" />
      </View>
    );
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      <SearchHeader onPress={() => setIsSearchModalVisible(true)} />
      
      <FilterBar
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
      />

      <FlatList
        data={filteredProperties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            onPress={() => handlePropertyPress(item)}
            onFavoriteToggle={() => handleFavoriteToggle(item.id)}
          />
        )}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMoreProperties}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />

      <SearchModal
        visible={isSearchModalVisible}
        onClose={() => setIsSearchModalVisible(false)}
        onSearch={handleSearch}
      />
    </View>
  );
}
