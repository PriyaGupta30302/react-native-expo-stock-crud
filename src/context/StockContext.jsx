import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const StockContext = createContext();

const STORAGE_KEY = "STOCK_ITEMS";

export const StockProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  /* ---------------------------------- */
  /* LOAD DATA ON APP START              */
  /* ---------------------------------- */
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const storedItems = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      } else {
        setItems([
          { id: 1, name: "Wheat", qty: 5 },
          { id: 2, name: "Rice", qty: 15 },
          { id: 3, name: "Basmati Rice", qty: 25 },
          { id: 4, name: "Pulse", qty: 50 },
        ]);
      }
      setIsLoaded(true);
    } catch (error) {
      console.log("Error loading stock", error);
    }
  };

  /* ---------------------------------- */
  /* SAVE DATA WHENEVER ITEMS CHANGE    */
  /* ---------------------------------- */
  useEffect(() => {
    if (isLoaded) {
      saveItems(items);
    }
  }, [items, isLoaded]);

  const saveItems = async (data) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.log("Error saving stock", error);
    }
  };

  /* ---------------------------------- */
  /* CRUD OPERATIONS                    */
  /* ---------------------------------- */
  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateItem = (updatedItem) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
  };

  return (
    <StockContext.Provider
      value={{ items, addItem, deleteItem, updateItem }}
    >
      {children}
    </StockContext.Provider>
  );
};
