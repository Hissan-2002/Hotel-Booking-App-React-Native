import { useMemo } from 'react';
import hotelsData from '@/data/hotels.json';
import { Hotel } from '@/types';

export interface HotelsQueryConfig {
  popular?: boolean;
  city?: string;
  searchText?: string;
  orderByField?: 'name' | 'rating';
  orderDirection?: 'asc' | 'desc';
  limitCount?: number;
}

export const useHotels = (config: HotelsQueryConfig) => {
  const hotels = useMemo(() => {
    let filtered = [...hotelsData.hotels] as unknown as Hotel[];

    if (config.popular) {
      filtered = filtered.filter(h => h.isPopular);
    }

    if (config.city) {
      filtered = filtered.filter(h => h.city.toLowerCase() === config.city!.toLowerCase());
    }

    if (config.searchText) {
      const search = config.searchText.toLowerCase();
      filtered = filtered.filter(
        h => h.name.toLowerCase().includes(search) || h.city.toLowerCase().includes(search)
      );
    }

    if (config.orderByField) {
      filtered.sort((a, b) => {
        let valA = a[config.orderByField!];
        let valB = b[config.orderByField!];
        
        if (typeof valA === 'string' && typeof valB === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return config.orderDirection === 'asc' ? -1 : 1;
        if (valA > valB) return config.orderDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    if (config.limitCount) {
      filtered = filtered.slice(0, config.limitCount);
    }

    return filtered;
  }, [config.popular, config.city, config.searchText, config.orderByField, config.orderDirection, config.limitCount]);

  return { hotels, loading: false, error: null };
};
