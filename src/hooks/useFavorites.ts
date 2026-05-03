import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  onSnapshot,
  doc,
  getDocs,
  setDoc,
} from 'firebase/firestore';

import { db } from '@/services/firebase';
import { Hotel } from '@/types';

export const useFavorites = (userId?: string) => {
  const [favorites, setFavorites] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) {
      setFavorites([]);
      return;
    }

    setLoading(true);
    const unsub = onSnapshot(collection(db, 'users', userId, 'favorites'), (snapshot) => {
      const items = snapshot.docs.map((item) => ({ id: item.id, ...(item.data() as Omit<Hotel, 'id'>) }));
      setFavorites(items);
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });

    return () => unsub();
  }, [userId]);

  const toggleFavorite = useCallback(
    async (hotel: Hotel) => {
      if (!userId) return;
      const ref = doc(db, 'users', userId, 'favorites', hotel.id);
      const exists = favorites.some((item) => item.id === hotel.id);
      if (exists) {
        await deleteDoc(ref);
      } else {
        await setDoc(ref, hotel);
      }
    },
    [favorites, userId],
  );

  return { favorites, loading, toggleFavorite, reload: () => {} };
};
