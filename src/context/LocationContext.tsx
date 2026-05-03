import { ReactNode, createContext, useContext, useState } from 'react';

type LocationContextValue = {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cities: string[];
};

const LocationContext = createContext<LocationContextValue | null>(null);

const CITIES = ['All Cities', 'Lahore', 'Karachi', 'Islamabad', 'Hunza', 'Peshawar', 'Quetta', 'Gilgit'];

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCity, setSelectedCity] = useState('All Cities');

  return (
    <LocationContext.Provider value={{ selectedCity, setSelectedCity, cities: CITIES }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error('useLocation must be used within LocationProvider');
  }
  return ctx;
};
