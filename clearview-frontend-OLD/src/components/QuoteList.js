import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function QuoteList({ quotes }) {
  if (!quotes.length) {
    return (
      <View style={styles.empty}>
        <Text>No quotes yet. Create one on the New Quote tab.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={quotes}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.client}>{item.clientName}</Text>
          <Text style={styles.total}>${item.total.toFixed(2)}</Text>
          <Text style={styles.sub}>
            {item.floors} floors • {item.windowCount} windows
          </Text>
          {item.note ? <Text style={styles.note}>Note: {item.note}</Text> : null}
          <Text style={styles.date}>
            {new Date(item.createdAt).toLocaleString()}
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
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
    marginBottom: 12
  },
  client: {
    fontSize: 16,
    fontWeight: '600'
  },
  total: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 4
  },
  sub: {
    fontSize: 12,
    color: '#555'
  },
  note: {
    fontSize: 12,
    marginTop: 4
  },
  date: {
    fontSize: 11,
    color: '#777',
    marginTop: 6
  }
});
