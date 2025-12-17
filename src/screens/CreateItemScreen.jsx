import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { StockContext } from '../context/StockContext';
import StockItem from '../components/StockItem';

export default function CreateItemScreen() {
  const { items, addItem, updateItem } = useContext(StockContext);

  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!name || !qty) return;

    if (editId) {
      updateItem({ id: editId, name, qty: Number(qty) });
    } else {
      addItem({ id: Date.now(), name, qty: Number(qty) });
    }

    setName('');
    setQty('');
    setEditId(null);
  };

  const handleEdit = item => {
    setName(item.name);
    setQty(String(item.qty));
    setEditId(item.id);
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.card}>
        {/* Item Name */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Enter item name..."
            placeholderTextColor="#b0b0b0"
            value={name}
            onChangeText={text => setName(text.replace(/[^a-zA-Z ]/g, ''))}
            style={styles.input}
          />
        </View>

        {/* Quantity */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Enter stock amount..."
            placeholderTextColor="#b0b0b0"
            value={qty}
            onChangeText={text => setQty(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, editId && styles.editButton]}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>
            {editId ? 'EDIT ITEM IN STOCK' : 'ADD ITEM IN STOCK'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <StockItem item={item} showActions onEdit={handleEdit} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginLeft: 16,
    marginTop: 10,
  },

  card: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
    elevation: 5,
  },

  inputWrapper: {
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },

  input: {
    height: 50,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#333',
  },

  button: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#2f9cf4',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  editButton: {
    backgroundColor: '#c9c3f2', // same as your edit screenshot
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    letterSpacing: 0.4,
  },
});

