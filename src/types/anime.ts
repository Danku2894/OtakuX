export interface JikanImage {
  jpg: {
    image_url: string;
    large_image_url: string;
  };
  webp: {
    image_url: string;
    large_image_url: string;
  };
}

export interface JikanAnime {
  mal_id: number;
  title: string;
  title_english: string;
  title_japanese: string;
  images: JikanImage;
  synopsis: string;
  score: number;
  genres: { name: string }[];
  status: string;
  episodes: number;
  year: number;
}

export interface JikanResponse<T> {
  data: T;
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
  };
}

// Internal App Model
export interface Anime {
  id: string;
  title: string;
  imageUrl: string;
  bannerUrl?: string;
  rating?: number;
  genres?: string[];
  description?: string;
  year?: number;
}
