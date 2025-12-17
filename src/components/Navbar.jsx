import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AllItemsScreen from '../screens/AllItemsScreen';
import LowStockScreen from '../screens/LowStockScreen';
import CreateItemScreen from '../screens/CreateItemScreen';

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('all');

  const renderScreen = () => {
    if (activeTab === 'all') return <AllItemsScreen />;
    if (activeTab === 'low') return <LowStockScreen />;
    return <CreateItemScreen />;
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.tabs}>
        <Tab title="All Items" active={activeTab === 'all'} onPress={() => setActiveTab('all')} />
        <Tab title="Low Stock" active={activeTab === 'low'} onPress={() => setActiveTab('low')} />
        <Tab title="Create" active={activeTab === 'create'} onPress={() => setActiveTab('create')} />
      </View>

      <View style={{ flex: 1 }}>{renderScreen()}</View>
    </View>
  );
}

const Tab = ({ title, active, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.tab, active && styles.activeTab]}
  >
    <Text style={[styles.tabText, active && styles.activeText]}>
      {title}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 80,
    paddingBottom: 8,
  },
  tab: {
    backgroundColor: '#eee',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#8BC34A',
  },
  tabText: {
    color: '#555',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
  },
});
