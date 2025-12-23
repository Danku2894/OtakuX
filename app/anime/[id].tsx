import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useTheme } from '@/components/ThemeContext';
import { animeApi } from '@/api/animeApi';
import { Anime } from '@/types/anime';
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StatusBar } from 'expo-status-bar';
import { useMyList } from '@/components/MyListContext';

export default function AnimeDetailScreen() {
  const { id } = useLocalSearchParams();
  const { colors } = useTheme();
  const router = useRouter();

  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);

  // My List Hook
  const { addToMyList, removeFromMyList, isInMyList } = useMyList();
  const inList = anime ? isInMyList(anime.id) : false;

  useEffect(() => {
    if (id) {
      loadDetails(id as string);
    }
  }, [id]);

  const loadDetails = async (animeId: string) => {
    try {
      setLoading(true);
      const data = await animeApi.getAnimeDetails(animeId);
      setAnime(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = () => {
      // @ts-ignore
      router.push(`/watch/${id}`);
  };

  const toggleMyList = async () => {
      if (!anime) return;
      if (inList) {
          await removeFromMyList(anime.id);
      } else {
          await addToMyList(anime);
      }
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  if (!anime) {
      return (
          <View style={[styles.center, { backgroundColor: colors.background }]}>
              <Text style={{color: colors.text}}>Anime not found</Text>
          </View>
      )
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.hero}>
            <Image source={{ uri: anime.imageUrl }} style={styles.heroImage} resizeMode="cover" />
            <LinearGradient
                colors={['transparent', colors.background]}
                style={styles.gradient}
            />
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <FontAwesome name="arrow-left" size={24} color="#fff" />
            </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
            <Text style={[styles.title, { color: colors.text }]}>{anime.title}</Text>
            
            <View style={styles.metaRow}>
                <Text style={styles.matchText}>{anime.rating ? `${anime.rating} Score` : 'New'}</Text>
                <Text style={[styles.yearText, { color: colors.text }]}>{anime.year}</Text>
                <View style={styles.hdBadge}>
                    <Text style={styles.hdText}>HD</Text>
                </View>
            </View>

            {/* Actions */}
            <TouchableOpacity style={[styles.playButton, { backgroundColor: colors.text }]} onPress={handlePlay}>
                <FontAwesome name="play" size={20} color={colors.background} />
                <Text style={[styles.playText, { color: colors.background }]}>Play</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.downloadButton, { backgroundColor: colors.card }]} onPress={toggleMyList}>
                <FontAwesome name={inList ? "check" : "plus"} size={20} color={colors.text} />
                <Text style={[styles.downloadText, { color: colors.text }]}>
                    {inList ? "My List" : "Add to My List"}
                </Text>
            </TouchableOpacity>

            <Text style={[styles.description, { color: colors.text }]}>
                {anime.description}
            </Text>

            <Text style={[styles.cast, { color: '#777' }]}>
                Genres: {anime.genres?.join(', ')}
            </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hero: {
      height: 400,
      position: 'relative',
  },
  heroImage: {
      width: '100%',
      height: '100%',
  },
  gradient: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 200,
  },
  backButton: {
      position: 'absolute',
      top: 50,
      left: 20,
      zIndex: 10,
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: 8,
      borderRadius: 20,
  },
  content: {
      padding: 20,
      marginTop: -40, // Overlap gradient
  },
  title: {
      fontSize: 30,
      fontWeight: 'bold',
      marginBottom: 10,
  },
  metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
      gap: 15,
  },
  matchText: {
      color: '#46d369', // Netflix green
      fontWeight: 'bold',
  },
  yearText: {
      opacity: 0.8,
  },
  hdBadge: {
      borderWidth: 1,
      borderColor: '#777',
      borderRadius: 3,
      paddingHorizontal: 4,
  },
  hdText: {
      color: '#777',
      fontSize: 10,
      fontWeight: 'bold',
  },
  playButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      borderRadius: 4,
      marginBottom: 10,
      gap: 8,
  },
  playText: {
      fontSize: 16,
      fontWeight: 'bold',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 4,
    marginBottom: 20,
    gap: 8,
  },
  downloadText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
      fontSize: 14,
      lineHeight: 20,
      marginBottom: 10,
  },
  cast: {
      fontSize: 12,
  },
});
