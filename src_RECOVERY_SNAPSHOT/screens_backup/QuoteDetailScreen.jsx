import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function QuoteDetailScreen({ route }) {
  const quote = route?.params?.quote || {
    quoteId: "#Q187",
    customerName: "John Smith",
    address: "123 Oak St, Austin TX",
    windows: 24,
    gutterFeet: 180,
    pressureSqft: 800,
    extraFees: 100,
    difficulty: "normal",
    total: 588,
    status: "Sent",
    createdAt: "Dec 9, 2025"
  };

  const difficultyMultiplier = quote.difficulty === "high" ? 1.3 : quote.difficulty === "medium" ? 1.15 : 1;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quote Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Quote ID</Text>
        <Text style={styles.value}>{quote.quoteId}</Text>

        <Text style={styles.label}>Customer</Text>
        <Text style={styles.value}>{quote.customerName}</Text>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{quote.address}</Text>

        <Text style={styles.label}>Date</Text>
        <Text style={styles.value}>{quote.createdAt}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={[styles.status, 
          quote.status === "Paid" ? styles.paid :
          quote.status === "Sent" ? styles.sent :
          quote.status === "Accepted" ? styles.accepted :
          styles.draft
        ]}>
          {quote.status}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Services</Text>
        <Text style={styles.line}>Windows: {quote.windows} × $12 = ${(quote.windows * 12).toFixed(2)}</Text>
        {quote.gutterFeet > 0 && <Text style={styles.line}>Gutter Cleaning: {quote.gutterFeet} ft × $1.8 = ${(quote.gutterFeet * 1.8).toFixed(2)}</Text>}
        {quote.pressureSqft > 0 && <Text style={styles.line}>Pressure Washing: {quote.pressureSqft} sqft × $0.45 = ${(quote.pressureSqft * 0.45).toFixed(2)}</Text>}
        {quote.extraFees > 0 && <Text style={styles.line}>Extra Fees: ${quote.extraFees.toFixed(2)}</Text>}
        {quote.difficulty !== "normal" && <Text style={styles.line}>Difficulty Multiplier: ×{difficultyMultiplier.toFixed(2)}</Text>}
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalPrice}>${quote.total.toFixed(2)}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonText}>Send Quote</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonSecondary}>
          <Text style={styles.buttonTextSecondary}>Edit Quote</Text>
        </TouchableOpacity>
      </View>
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
  value: {
    color: "#e5e7eb",
    fontSize: 18,
    marginBottom: 16
  },
  sectionTitle: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12
  },
  line: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 8
  },
  status: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16
  },
  paid: { color: "#22c55e" },
  sent: { color: "#f59e0b" },
  accepted: { color: "#38bdf8" },
  draft: { color: "#9ca3af" },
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
  actions: {
    gap: 16
  },
  buttonPrimary: {
    backgroundColor: "#38bdf8",
    padding: 18,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonSecondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#38bdf8",
    padding: 18,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 18
  },
  buttonTextSecondary: {
    color: "#38bdf8",
    fontWeight: "600",
    fontSize: 18
  }
});
