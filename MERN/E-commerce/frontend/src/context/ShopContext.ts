import { createContext } from "react";
import { Product } from './types';

export interface ShopContextType {
  products: Product[];
  currency: string;
  delivery_fee: number;
  search: string;
  showSearch: boolean;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  setShowSearch: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ShopContext = createContext<ShopContextType | undefined>(undefined);
