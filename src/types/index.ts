import { User } from 'firebase/auth';
import { Timestamp } from 'firebase/firestore';

export interface Facility {
  name: string;
  icon?: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  ownerName: string;
  ownerPhone: string;
  imageUrls: string[];
  facilities: Facility[];
  isPopular: boolean;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';
export type PaymentMethod = 'card' | 'cash_on_arrival';

export interface Booking {
  id?: string;
  userId: string;
  hotelId: string;
  hotelName: string;
  hotelImage: string;
  checkInDate: Timestamp;
  checkOutDate: Timestamp;
  checkInTime: string;
  guests: number;
  totalNights: number;
  pricePerNight: number;
  totalPrice: number;
  status: BookingStatus;
  paymentMethod: PaymentMethod;
  createdAt: Timestamp;
}

export interface UserProfile {
  name: string;
  email: string;
  profileImageUrl?: string;
  createdAt: Timestamp;
}

export interface OnboardingItem {
  title: string;
  description: string;
  imageColor: string;
}

export type AuthState = {
  user: User | null;
  loading: boolean;
};
