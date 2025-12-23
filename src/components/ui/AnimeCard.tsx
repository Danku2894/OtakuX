import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { useTheme } from '@/components/ThemeContext';

export interface Anime {
  id: string;
  title: string;
  imageUrl: string;
}

interface AnimeCardProps {
  anime: Anime;
  onPress?: (anime: Anime) => void;
  width?: number;
  height?: number;
}

export const AnimeCard = ({ anime, onPress, width = 110, height = 160 }: AnimeCardProps) => {
  const { colors } = useTheme();
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  return (
    <Pressable
      onPress={() => onPress?.(anime)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={({ pressed }) => [styles.container, { width }]}
    >
      <Animated.View style={[styles.imageContainer, { height, transform: [{ scale: scaleValue }] }]}>
        <Image source={{ uri: anime.imageUrl }} style={styles.image} resizeMode="cover" />
      </Animated.View>
      <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>
        {anime.title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
  },
  imageContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#333',
    marginBottom: 6,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.8,
  },
});
