import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { defaultRates } from '../quoteCalculator';

export default function SettingsScreen({ rates, onChangeRates }) {
  const [localRates, setLocalRates] = useState(rates || defaultRates);

  const updateField = (key, value) => {
    const num = Number(value);
    setLocalRates((prev) => ({ ...prev, [key]: isNaN(num) ? 0 : num }));
  };

  const handleSave = () => {
    onChangeRates(localRates);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Rate Card</Text>
      {Object.keys(localRates).map((key) => (
        <View key={key} style={styles.field}>
          <Text style={styles.label}>{key}</Text>
          <TextInput
            style={styles.input}
            value={String(localRates[key])}
            onChangeText={(value) => updateField(key, value)}
            keyboardType="numeric"
          />
        </View>
      ))}
      <Button title="Save Rates" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12
  },
  field: {
    marginBottom: 8
  },
  label: {
    fontSize: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6
  }
});
