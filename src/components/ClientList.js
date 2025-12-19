import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function ClientList({ clients }) {
  if (!clients.length) {
    return (
      <View style={styles.empty}>
        <Text>No clients yet. Add one below.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={clients}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          {item.address ? <Text style={styles.text}>{item.address}</Text> : null}
          {item.phone ? <Text style={styles.text}>📞 {item.phone}</Text> : null}
          {item.email ? <Text style={styles.text}>✉️ {item.email}</Text> : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16
  },
  list: {
    padding: 16
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },
  name: {
    fontSize: 15,
    fontWeight: '600'
  },
  text: {
    fontSize: 12,
    marginTop: 2
  }
});
