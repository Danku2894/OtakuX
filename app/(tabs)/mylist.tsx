import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/components/ThemeContext';
import { useTranslation } from 'react-i18next';
import { useMyList } from '@/components/MyListContext';
import { AnimeCard } from '@/components/ui/AnimeCard';
import { useRouter, Href } from 'expo-router';

export default function MyListScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { myList } = useMyList();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <Text style={[styles.headerTitle, { color: colors.text }]}>{t('mylist')}</Text>
      
      {myList.length === 0 ? (
          <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: colors.text }]}>No anime in your list yet.</Text>
          </View>
      ) : (
          <FlatList
            data={myList}
            numColumns={3}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
                <View style={styles.gridItem}>
                    <AnimeCard 
                        anime={item} 
                        width={100} 
                        height={150} 
                        onPress={() => router.push(`/anime/${item.id}` as Href)} 
                    />
                </View>
            )}
          />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      margin: 20,
  },
  listContent: {
      paddingHorizontal: 10,
  },
  gridItem: {
      flex: 1,
      margin: 5,
      alignItems: 'center', // Center card in grid cell
  },
  emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  emptyText: {
      opacity: 0.5,
  }
});
