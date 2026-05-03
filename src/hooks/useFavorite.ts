import { useEffect, useState } from 'react';
import { doc, onSnapshot, deleteDoc, setDoc } from 'firebase/firestore';
import { useAuthContext } from '@/context/AuthContext';
import { db } from '@/services/firebase';
import { Hotel } from '@/types';

export function useFavorite(hotel: Hotel) {
  const { user } = useAuthContext();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!user || !hotel) return;
    const unsub = onSnapshot(doc(db, 'users', user.uid, 'favorites', hotel.id), (snap) => {
      setIsFavorite(snap.exists());
    });
    return unsub;
  }, [user, hotel]);

  const toggleFavorite = async () => {
    if (!user || !hotel) return;
    const ref = doc(db, 'users', user.uid, 'favorites', hotel.id);
    if (isFavorite) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, hotel);
    }
  };

  return { isFavorite, toggleFavorite };
}
