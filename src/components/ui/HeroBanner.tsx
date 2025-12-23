import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity, FlatList, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useTheme } from '@/components/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Anime } from '@/types/anime';

const { width } = Dimensions.get('window');
const HEIGHT = 480;

interface HeroBannerProps {
  items: Anime[];
  onPress: (item: Anime) => void;
  onPlay: (item: Anime) => void;
  onMyList: (item: Anime) => void;
}

export const HeroBanner = ({ items, onPress, onPlay, onMyList }: HeroBannerProps) => {
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  // Auto-play Logic
  useEffect(() => {
    if (items.length <= 1) return;

    const interval = setInterval(() => {
      let nextIndex = activeIndex + 1;
      if (nextIndex >= items.length) {
        nextIndex = 0;
      }
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setActiveIndex(nextIndex);
    }, 5000); // 5 seconds slide

    return () => clearInterval(interval);
  }, [activeIndex, items.length]);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    if (roundIndex !== activeIndex) {
        setActiveIndex(roundIndex);
    }
  };

  const renderItem = ({ item }: { item: Anime }) => (
    <View style={[styles.slide, { width, height: HEIGHT }]}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.6)', colors.background]}
        style={styles.gradient}
      />

      <View style={styles.content}>
        <Text style={[styles.title, { color: '#fff' }]} numberOfLines={2}>
            {item.title}
        </Text>
        
        {/* Genre Tags (Mock if missing) */}
        <View style={styles.tagsRow}>
            {(item.genres || ['Anime']).slice(0, 3).map((tag, index) => (
              <React.Fragment key={tag}>
                <Text style={styles.tag}>{tag}</Text>
                {index < (item.genres?.length || 1) - 1 && <Text style={styles.dot}>•</Text>}
              </React.Fragment>
            ))}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.myListButton} onPress={() => onMyList(item)}>
             <FontAwesome name="plus" size={24} color="#fff" />
             <Text style={styles.buttonTextSmall}>My List</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.playButton, { backgroundColor: '#fff' }]} onPress={() => onPlay(item)}>
             <FontAwesome name="play" size={24} color="#000" />
             <Text style={[styles.playButtonText, { color: '#000' }]}>Play</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoButton} onPress={() => onPress(item)}>
             <FontAwesome name="info-circle" size={24} color="#fff" />
             <Text style={styles.buttonTextSmall}>Info</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (!items || items.length === 0) return null;

  return (
    <View style={[styles.container, { height: HEIGHT }]}>
      <FlatList
        ref={flatListRef}
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onMomentumScrollEnd={onScroll}
        decelerationRate="fast"
      />

      {/* Pagination Pattern */}
      <View style={styles.pagination}>
        {items.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dotIndicator,
              { backgroundColor: index === activeIndex ? colors.tint : 'rgba(255,255,255,0.5)' }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    marginBottom: 0,
    position: 'relative',
  },
  slide: {
      position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  content: {
    position: 'absolute',
    bottom: 30, // Adjust for dots
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  tag: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  dot: {
    color: '#fff',
    marginHorizontal: 8,
    fontSize: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '100%',
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 4,
    gap: 8,
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  myListButton: {
    alignItems: 'center',
    gap: 4,
  },
  infoButton: {
    alignItems: 'center',
    gap: 4,
  },
  buttonTextSmall: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  pagination: {
      position: 'absolute',
      bottom: 10,
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
  },
  dotIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
  }
});
