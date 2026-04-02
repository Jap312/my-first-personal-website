import { create } from 'zustand';

export interface Restaurant {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  rating: number;
  address: string;
  distance: number;
  phone?: string;
  opening_hours?: string;
  photos?: string[];
  type?: string;
}

export interface AppState {
  currentLocation: {
    lat: number;
    lng: number;
    address: string;
  } | null;
  restaurants: Restaurant[];
  isLoading: boolean;
  selectedRestaurant: Restaurant | null;
  
  setCurrentLocation: (location: AppState['currentLocation']) => void;
  setRestaurants: (restaurants: Restaurant[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  setSelectedRestaurant: (restaurant: Restaurant | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentLocation: null,
  restaurants: [],
  isLoading: false,
  selectedRestaurant: null,
  
  setCurrentLocation: (location) => set({ currentLocation: location }),
  setRestaurants: (restaurants) => set({ restaurants }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setSelectedRestaurant: (selectedRestaurant) => set({ selectedRestaurant }),
}));
