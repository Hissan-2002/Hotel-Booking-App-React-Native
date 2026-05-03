import { Firestore } from 'firebase/firestore';

export const seedHotels = async (firestore: Firestore) => {
  // Seeding is disabled as we are using local JSON data for hotels to prevent permission errors.
  return;
};
