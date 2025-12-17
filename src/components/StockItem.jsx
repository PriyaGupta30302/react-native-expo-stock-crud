import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StockContext } from '../context/StockContext';

export default function StockItem({ item, showActions = false, onEdit }) {
  const { deleteItem } = useContext(StockContext);

  const getRowStyle = (qty) => {
    if (qty < 20) return styles.low;      // pink
    if (qty > 80) return styles.high;     // green
    return styles.normal;                 // yellow
  };

  return (
    <View style={[styles.row, getRowStyle(item.qty)]}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.qty}>{item.qty}</Text>

      {showActions && (
        <>
          <TouchableOpacity onPress={() => onEdit(item)}>
            <Text style={styles.action}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => deleteItem(item.id)}>
            <Text style={styles.action}>Delete</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 12,
    borderRadius: 12,
  },
  low: {
    backgroundColor: '#ffd6d6',
  },
  normal: {
    backgroundColor: '#fff3cd',
  },
  high: {
    backgroundColor: '#d9f7be',
  },
  name: {
    flex: 2,
    fontWeight: '500',
  },
  qty: {
    flex: 1,
    textAlign: 'center',
  },
  action: {
    marginLeft: 10,
    fontSize: 13,
  },
});
