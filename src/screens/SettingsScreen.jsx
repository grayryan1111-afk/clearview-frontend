import React from "react";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.card}>
        <Text style={styles.section}>Company Info</Text>
        <Text style={styles.item}>Clearview Cleaning</Text>
        <Text style={styles.item}>info@clearview.com</Text>
        <Text style={styles.item}>555-123-4567</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Subscription</Text>
        <Text style={styles.item}>Plan: Pro</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Manage Billing</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>App</Text>
        <Text style={styles.item}>Version 1.0.0</Text>
        <Text style={styles.item}>Dark Mode: On</Text>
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
  section: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12
  },
  item: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 8
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16
  }
});
