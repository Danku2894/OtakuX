import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator, Text } from 'react-native';
import { useRouter, Href } from 'expo-router';
import { useTheme } from '@/components/ThemeContext';
import { useTranslation } from 'react-i18next';
import { HeroBanner } from '@/components/ui/HeroBanner';
import { AnimeRow } from '@/components/ui/AnimeRow';
import { StatusBar } from 'expo-status-bar';
import { animeApi } from '@/api/animeApi';
import { Anime } from '@/types/anime';
import { Skeleton } from '@/components/ui/Skeleton';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [trending, setTrending] = useState<Anime[]>([]);
  const [seasonal, setSeasonal] = useState<Anime[]>([]);
  const [upcoming, setUpcoming] = useState<Anime[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch in parallel for speed
      const [trendingData, seasonalData, upcomingData] = await Promise.all([
        animeApi.getTrendingAnime(),
        animeApi.getSeasonalAnime(),
        animeApi.getUpcomingAnime(),
      ]);

      setTrending(trendingData);
      setSeasonal(seasonalData);
      setUpcoming(upcomingData);
      
    } catch (err) {
      console.error(err);
      setError('Failed to load anime data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handlePressItem = (anime: Anime) => {
      console.log('Pressed anime:', anime.title);
      router.push(`/anime/${anime.id}` as Href);
  };

  if (loading) {
      return (
          <View style={[styles.container, { backgroundColor: colors.background, paddingTop: 50 }]}>
              {/* Hero Skeleton */}
              <View style={{ height: 450, width: '100%', paddingHorizontal: 20 }}>
                  <Skeleton height="100%" borderRadius={8} />
              </View>
              
              {/* Rows Skeleton */}
              <View style={{ marginTop: 20, paddingHorizontal: 16 }}>
                  <Skeleton width={150} height={20} style={{ marginBottom: 10 }} />
                  <View style={{ flexDirection: 'row' }}>
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                  </View>
              </View>

               <View style={{ marginTop: 20, paddingHorizontal: 16 }}>
                  <Skeleton width={150} height={20} style={{ marginBottom: 10 }} />
                  <View style={{ flexDirection: 'row' }}>
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                      <Skeleton width={110} height={160} style={{ marginRight: 12 }} />
                  </View>
              </View>
          </View>
      )
  }

  if (error) {
    return (
        <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
            <Text style={{ color: colors.text }}>{error}</Text>
        </View>
    )
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style="light" />
      
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 100 }} 
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        
        {trending.length > 0 && (
            <HeroBanner 
                items={trending.slice(0, 5)} 
                onPlay={(item) => router.push(`/watch/${item.id}` as Href)}
                onMyList={(item) => console.log('Add to list', item.title)}
                onPress={(item) => router.push(`/anime/${item.id}` as Href)}
            />
        )}

        <View style={styles.rowsContainer}>
            <AnimeRow title={t('trending')} data={trending} onPressItem={handlePressItem} />
            <AnimeRow title={t('simulcast')} data={seasonal} onPressItem={handlePressItem} />
            <AnimeRow title={t('upcoming')} data={upcoming} onPressItem={handlePressItem} />
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  rowsContainer: {
      marginTop: 0, // Removed negative margin to prevent overlap issues
      zIndex: 10,
      gap: 12,
  }
});
