import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PaymentSuccessScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✓</Text>
      <Text style={styles.title}>Payment Successful!</Text>
      <Text style={styles.message}>Thank you for your payment. Your quote has been confirmed and our team will contact you soon to schedule the service.</Text>

      <TouchableOpacity style={styles.button} onPress={() => window.location.href = "/"}>
        <Text style={styles.buttonText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  icon: {
    fontSize: 80,
    color: "#22c55e",
    marginBottom: 30
  },
  title: {
    color: "#22c55e",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 20
  },
  message: {
    color: "#e5e7eb",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 26
  },
  button: {
    backgroundColor: "#38bdf8",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 18
  }
});
