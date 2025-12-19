import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const tabs = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'newQuote', label: 'New Quote' },
  { key: 'clients', label: 'Clients' },
  { key: 'settings', label: 'Settings' }
];

export default function BottomNav({ current, onChange }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.tab,
            current === tab.key && styles.tabActive
          ]}
          onPress={() => onChange(tab.key)}
        >
          <Text style={current === tab.key ? styles.textActive : styles.text}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#ddd'
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center'
  },
  tabActive: {
    borderTopWidth: 2,
    borderColor: '#007bff'
  },
  text: {
    fontSize: 12
  },
  textActive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007bff'
  }
});
