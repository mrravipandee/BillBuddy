// src/components/ShopContextProvider/ShopContextProvider.tsx
import React, { ReactNode, useState } from "react";
import { ShopContext, ShopContextType } from "./ShopContext"; // Import context and types
import { products } from "../assets/assets"; // Import products

interface ShopContextProviderProps {
  children: ReactNode;
}

const ShopContextProvider: React.FC<ShopContextProviderProps> = (props) => {
  const currency = '₹';
  const delivery_fee = 70;
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const value: ShopContextType = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
