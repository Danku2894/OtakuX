import { Anime, JikanAnime, JikanResponse } from '@/types/anime';

const BASE_URL = 'https://api.jikan.moe/v4';

// Helper to transform Jikan data to our App Model
const transformAnime = (item: JikanAnime): Anime => {
  return {
    id: item.mal_id.toString(),
    title: item.title_english || item.title,
    imageUrl: item.images.jpg.large_image_url || item.images.jpg.image_url,
    bannerUrl: item.images.jpg.large_image_url, // Jikan doesn't always have banner, use large poster
    rating: item.score,
    genres: item.genres.map((g) => g.name).slice(0, 3),
    description: item.synopsis,
    year: item.year,
  };
};

// Retry logic helper for "Too Many Requests" (Jikan rate limit)
const fetchWithRetry = async (url: string, retries = 3, delay = 1000): Promise<any> => {
    try {
        const response = await fetch(url);
        
        if (response.status === 429 && retries > 0) {
            console.warn(`Rate limited. Retrying in ${delay}ms...`);
            await new Promise(res => setTimeout(res, delay));
            return fetchWithRetry(url, retries - 1, delay * 2);
        }

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return await response.json();
    } catch (error) {
        if (retries > 0) {
             await new Promise(res => setTimeout(res, delay));
             return fetchWithRetry(url, retries - 1, delay * 2);
        }
        throw error;
    }
}

export const animeApi = {
  getTopAnime: async (): Promise<Anime[]> => {
    const data: JikanResponse<JikanAnime[]> = await fetchWithRetry(`${BASE_URL}/top/anime?filter=bypopularity&limit=10`);
    return data.data.map(transformAnime);
  },

  getTrendingAnime: async (): Promise<Anime[]> => {
    const data: JikanResponse<JikanAnime[]> = await fetchWithRetry(`${BASE_URL}/top/anime?filter=airing&limit=10`);
    return data.data.map(transformAnime);
  },

  getSeasonalAnime: async (): Promise<Anime[]> => {
    const data: JikanResponse<JikanAnime[]> = await fetchWithRetry(`${BASE_URL}/seasons/now?limit=10`);
    return data.data.map(transformAnime);
  },

  getUpcomingAnime: async (): Promise<Anime[]> => {
      const data: JikanResponse<JikanAnime[]> = await fetchWithRetry(`${BASE_URL}/seasons/upcoming?limit=10`);
      return data.data.map(transformAnime);
  },

  searchAnime: async (query: string): Promise<Anime[]> => {
    const data: JikanResponse<JikanAnime[]> = await fetchWithRetry(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=20`);
    return data.data.map(transformAnime);
  },

  getAnimeDetails: async (id: string): Promise<Anime> => {
     const data = await fetchWithRetry(`${BASE_URL}/anime/${id}`);
     return transformAnime(data.data);
  }
};
