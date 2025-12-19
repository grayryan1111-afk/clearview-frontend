import React, { useState } from "react";

export default function ManualAdjustScreen({ route }) {
  const initial = route?.params?.results || { windows: 0, gutterFeet: 0, pressureSqft: 0, extraFees: 0 };
  const [windows, setWindows] = useState(initial.windows);
  const [gutterFeet, setGutterFeet] = useState(initial.gutterFeet);
  const [pressureSqft, setPressureSqft] = useState(initial.pressureSqft);
  const [extraFees, setExtraFees] = useState(initial.extraFees);

  const total = windows * 12 + gutterFeet * 1.8 + pressureSqft * 0.45 + extraFees;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual Adjust</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Windows</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={windows.toString()} onChangeText={v => setWindows(+v || 0)} />
        <Text style={styles.line}>$12 each = ${(windows * 12).toFixed(2)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Gutter Cleaning (feet)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={gutterFeet.toString()} onChangeText={v => setGutterFeet(+v || 0)} />
        <Text style={styles.line}>$1.8/ft = ${(gutterFeet * 1.8).toFixed(2)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Pressure Washing (sqft)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={pressureSqft.toString()} onChangeText={v => setPressureSqft(+v || 0)} />
        <Text style={styles.line}>$0.45/sqft = ${(pressureSqft * 0.45).toFixed(2)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Extra Fees</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={extraFees.toString()} onChangeText={v => setExtraFees(+v || 0)} />
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Save & View Summary</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20
  },
  title: {
    color: "#e5e7eb",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30
  },
  card: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20
  },
  label: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 8
  },
  input: {
    backgroundColor: "#1e293b",
    color: "#e5e7eb",
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 8
  },
  line: {
    color: "#e5e7eb",
    fontSize: 16
  },
  totalCard: {
    backgroundColor: "#0f172a",
    padding: 30,
    borderRadius: 16,
    alignItems: "center",
    marginVertical: 30
  },
  totalLabel: {
    color: "#9ca3af",
    fontSize: 16
  },
  totalPrice: {
    color: "#38bdf8",
    fontSize: 42,
    fontWeight: "800"
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 18,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 18
  }
});
