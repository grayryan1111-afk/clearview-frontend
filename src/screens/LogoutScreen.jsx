import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function LogoutScreen({ onConfirm }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Logout</Text>
      <Text style={styles.message}>Are you sure you want to log out?</Text>

      <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
        <Text style={styles.confirmText}>Yes, Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelBtn}>
        <Text style={styles.cancelText}>Cancel</Text>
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
  title: {
    color: "#e5e7eb",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 30
  },
  message: {
    color: "#9ca3af",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 60
  },
  confirmBtn: {
    backgroundColor: "#f97373",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 20
  },
  confirmText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18
  },
  cancelBtn: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12
  },
  cancelText: {
    color: "#38bdf8",
    fontWeight: "600",
    fontSize: 18
  }
});
