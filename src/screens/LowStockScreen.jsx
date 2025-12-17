import React, { useContext } from 'react';
import { FlatList } from 'react-native';
import { StockContext } from '../context/StockContext';
import StockItem from '../components/StockItem';

export default function LowStockScreen() {
  const { items } = useContext(StockContext);
  const lowStock = items.filter(item => item.qty < 80);

  return (
    <FlatList
      data={lowStock}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <StockItem item={item} />}
    />
  );
}
