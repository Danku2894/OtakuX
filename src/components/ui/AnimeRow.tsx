import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Anime, AnimeCard } from './AnimeCard';
import { useTheme } from '@/components/ThemeContext';

interface AnimeRowProps {
  title: string;
  data: Anime[];
  onPressItem?: (anime: Anime) => void;
}

export const AnimeRow = ({ title, data, onPressItem }: AnimeRowProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AnimeCard anime={item} onPress={onPressItem} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    marginLeft: 16,
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 4,
  },
});
