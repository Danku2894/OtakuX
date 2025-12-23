import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, ActivityIndicator, TouchableOpacity, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/components/ThemeContext';
import { useTranslation } from 'react-i18next';
import { animeApi } from '@/api/animeApi';
import { Anime } from '@/types/anime';
import { AnimeCard } from '@/components/ui/AnimeCard';
import { useRouter, Href } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function SearchScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialState, setInitialState] = useState(true);

  // Debounce Search Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length > 2) {
        performSearch(query);
      } else if (query.trim().length === 0) {
        setResults([]);
        setInitialState(true);
      }
    }, 600); // 600ms debounce

    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async (searchTerm: string) => {
    setLoading(true);
    setInitialState(false);
    try {
      const data = await animeApi.searchAnime(searchTerm);
      setResults(data);
    } catch (error) {
      console.error('Search error', error);
      // Optional: Handle error state in UI
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
      setQuery('');
      setResults([]);
      setInitialState(true);
      Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      
      {/* Search Header */}
      <View style={[styles.searchContainer, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <FontAwesome name="search" size={20} color={colors.text} style={{ opacity: 0.5 }} />
        <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder={t('search') + " anime..."}
            placeholderTextColor="#888"
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
        />
        {query.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
                <FontAwesome name="times-circle" size={20} color={colors.text} style={{ opacity: 0.5 }} />
            </TouchableOpacity>
        )}
      </View>

      {/* Content */}
      {loading ? (
           <View style={styles.centerContainer}>
               <ActivityIndicator size="large" color={colors.tint} />
           </View>
      ) : (
          <FlatList
            data={results}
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
            ListEmptyComponent={() => (
                !initialState ? (
                    <View style={styles.centerContainer}>
                        <Text style={{ color: colors.text, opacity: 0.5 }}>No results found.</Text>
                    </View>
                ) : (
                    <View style={styles.centerTopContainer}>
                        <FontAwesome name="search" size={50} color={colors.text} style={{ opacity: 0.2, marginBottom: 20 }} />
                        <Text style={{ color: colors.text, opacity: 0.5 }}>Type to find your favorite anime</Text>
                    </View>
                )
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
  searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: StyleSheet.hairlineWidth,
      gap: 12,
  },
  input: {
      flex: 1,
      fontSize: 16,
      height: 40,
  },
  listContent: {
      padding: 10,
  },
  gridItem: {
      flex: 1,
      margin: 5,
      alignItems: 'center',
  },
  centerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 200, // Approximate center since FlatList fills height
  },
  centerTopContainer: {
      flex: 1,
      alignItems: 'center',
      marginTop: 100,
  }
});
