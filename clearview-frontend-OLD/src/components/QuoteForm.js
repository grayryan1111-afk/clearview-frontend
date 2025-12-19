import React, { useState } from 'react';
import { View, Text, TextInput, Switch, Button, StyleSheet, ScrollView } from 'react-native';
import { calculateQuote } from '../quoteCalculator';

export default function QuoteForm({ onSubmit }) {
  const [clientName, setClientName] = useState('');
  const [floors, setFloors] = useState('2');
  const [windowCount, setWindowCount] = useState('25');
  const [inside, setInside] = useState(true);
  const [outside, setOutside] = useState(true);
  const [guttersFt, setGuttersFt] = useState('');
  const [screens, setScreens] = useState('');
  const [patioPanels, setPatioPanels] = useState('');
  const [skylights, setSkylights] = useState('');
  const [houseSqFt, setHouseSqFt] = useState('');
  const [note, setNote] = useState('');
  const [preview, setPreview] = useState(null);

  const buildInput = () => ({
    floors: Number(floors) || 1,
    windowCount: Number(windowCount) || 0,
    inside,
    outside,
    services: {
      guttersFt: Number(guttersFt) || 0,
      screens: Number(screens) || 0,
      patioPanels: Number(patioPanels) || 0,
      skylights: Number(skylights) || 0,
      houseSqFt: Number(houseSqFt) || 0
    }
  });

  const handleCalculate = () => {
    const result = calculateQuote(buildInput());
    setPreview(result);
  };

  const handleSave = () => {
    const result = preview || calculateQuote(buildInput());
    onSubmit({
      clientName: clientName || 'Walk-up client',
      floors: Number(floors) || 1,
      windowCount: Number(windowCount) || 0,
      inside,
      outside,
      services: {
        guttersFt: Number(guttersFt) || 0,
        screens: Number(screens) || 0,
        patioPanels: Number(patioPanels) || 0,
        skylights: Number(skylights) || 0,
        houseSqFt: Number(houseSqFt) || 0
      },
      note,
      subtotal: result.subtotal,
      tax: result.tax,
      total: result.total
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Client Name</Text>
      <TextInput
        style={styles.input}
        value={clientName}
        onChangeText={setClientName}
        placeholder="Smith Residence"
      />

      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.label}>Floors</Text>
          <TextInput
            style={styles.input}
            value={floors}
            onChangeText={setFloors}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.col}>
          <Text style={styles.label}>Window Count</Text>
          <TextInput
            style={styles.input}
            value={windowCount}
            onChangeText={setWindowCount}
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.switchRow}>
          <Text>Inside</Text>
          <Switch value={inside} onValueChange={setInside} />
        </View>
        <View style={styles.switchRow}>
          <Text>Outside</Text>
          <Switch value={outside} onValueChange={setOutside} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Add-ons</Text>

      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.label}>Gutters (ft)</Text>
          <TextInput
            style={styles.input}
            value={guttersFt}
            onChangeText={setGuttersFt}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.col}>
          <Text style={styles.label}>Screens</Text>
          <TextInput
            style={styles.input}
            value={screens}
            onChangeText={setScreens}
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.label}>Patio Panels</Text>
          <TextInput
            style={styles.input}
            value={patioPanels}
            onChangeText={setPatioPanels}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.col}>
          <Text style={styles.label}>Skylights</Text>
          <TextInput
            style={styles.input}
            value={skylights}
            onChangeText={setSkylights}
            keyboardType="numeric"
          />
        </View>
      </View>

      <Text style={styles.label}>House Wash (sq ft)</Text>
      <TextInput
        style={styles.input}
        value={houseSqFt}
        onChangeText={setHouseSqFt}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, { height: 70 }]}
        value={note}
        onChangeText={setNote}
        multiline
        placeholder="Access notes, ladder work, rope access, etc."
      />

      <View style={styles.buttonRow}>
        <Button title="Preview Price" onPress={handleCalculate} />
        <Button title="Save Quote" onPress={handleSave} />
      </View>

      {preview && (
        <View style={styles.preview}>
          <Text style={styles.previewTitle}>Preview</Text>
          <Text>Subtotal: ${preview.subtotal.toFixed(2)}</Text>
          <Text>Tax: ${preview.tax.toFixed(2)}</Text>
          <Text style={styles.previewTotal}>Total: ${preview.total.toFixed(2)}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  label: {
    fontSize: 13,
    marginBottom: 4
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    gap: 10
  },
  col: {
    flex: 1
  },
  switchRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginVertical: 8
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 8
  },
  preview: {
    marginTop: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8
  },
  previewTitle: {
    fontWeight: '600',
    marginBottom: 4
  },
  previewTotal: {
    marginTop: 4,
    fontWeight: '700'
  }
});
