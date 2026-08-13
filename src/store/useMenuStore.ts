import { create } from 'zustand';
import { MenuItem } from '@/data/menuData';

type MenuCategory = 'all' | 'makanan' | 'ekstra' | 'minuman';

interface MenuState {
  activeCategory: MenuCategory;
  selectedItem: MenuItem | null;
  setActiveCategory: (category: MenuCategory) => void;
  setSelectedItem: (item: MenuItem | null) => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  activeCategory: 'all',
  selectedItem: null,

  setActiveCategory: (category) => set({ activeCategory: category }),
  setSelectedItem: (item) => set({ selectedItem: item }),
}));
