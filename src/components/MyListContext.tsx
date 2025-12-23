import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Anime } from '@/types/anime';

const MY_LIST_KEY = 'OtakuX_MyList';

interface MyListContextType {
  myList: Anime[];
  addToMyList: (anime: Anime) => Promise<void>;
  removeFromMyList: (id: string) => Promise<void>;
  isInMyList: (id: string) => boolean;
}

const MyListContext = createContext<MyListContextType>({
  myList: [],
  addToMyList: async () => {},
  removeFromMyList: async () => {},
  isInMyList: () => false,
});

export const MyListProvider = ({ children }: { children: React.ReactNode }) => {
  const [myList, setMyList] = useState<Anime[]>([]);

  // Load list on mount
  useEffect(() => {
    loadMyList();
  }, []);

  const loadMyList = async () => {
    try {
      const storedList = await AsyncStorage.getItem(MY_LIST_KEY);
      if (storedList) {
        setMyList(JSON.parse(storedList));
      }
    } catch (error) {
      console.error('Failed to load My List', error);
    }
  };

  const addToMyList = async (anime: Anime) => {
    console.log('Attempting to add to list:', anime.title);
    try {
        const newList = [...myList, anime];
        setMyList(newList); // Optimistic update
        console.log('Updated State List Length:', newList.length);
        await AsyncStorage.setItem(MY_LIST_KEY, JSON.stringify(newList));
        console.log('Persisted to AsyncStorage');
    } catch (error) {
        console.error('Failed to add to My List', error);
    }
  };

  const removeFromMyList = async (id: string) => {
    try {
        const newList = myList.filter(item => item.id !== id);
        setMyList(newList); // Optimistic update
        await AsyncStorage.setItem(MY_LIST_KEY, JSON.stringify(newList));
    } catch (error) {
        console.error('Failed to remove from My List', error);
    }
  };

  const isInMyList = (id: string) => {
      return myList.some(item => item.id === id);
  };

  return (
    <MyListContext.Provider value={{ myList, addToMyList, removeFromMyList, isInMyList }}>
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => useContext(MyListContext);
