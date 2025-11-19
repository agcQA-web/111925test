import React, { useState } from 'react';
import { View, ScrollView, Dimensions, Image } from 'react-native';

interface ImageCarouselProps {
  images?: string[];
  height?: number;
}

export default function ImageCarousel({
  images = ['https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80'],
  height = 280,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const screenWidth = Dimensions.get('window').width;
  const imageWidth = screenWidth - 32; // Account for padding

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / imageWidth);
    setActiveIndex(index);
  };

  return (
    <View className="relative">
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {images.map((image, index) => (
          <Image
            key={index}
            source={{ uri: image }}
            style={{ width: imageWidth, height }}
            className="rounded-xl"
            resizeMode="cover"
          />
        ))}
      </ScrollView>
      
      {/* Dot Indicators */}
      <View className="absolute bottom-3 left-0 right-0 flex-row justify-center items-center">
        {images.map((_, index) => (
          <View
            key={index}
            className={`w-1.5 h-1.5 rounded-full mx-1 ${
              index === activeIndex ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </View>
    </View>
  );
}
