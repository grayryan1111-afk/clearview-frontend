import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from "react-native";
import axios from "axios";

const API = "http://localhost:5000";

export default function NewQuoteScreen() {
  const [address, setAddress] = useState("");
  const [streetViewUrl, setStreetViewUrl] = useState("");
  const [detected, setDetected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const searchAddress = async () => {
    if (!address.trim()) return setMsg("Enter address");
    setLoading(true);
    setMsg("Searching...");
    try {
      const res = await axios.post(`${API}/ai/detect-coordinates`, { address });
      setStreetViewUrl(res.data.streetViewUrl);
      setMsg("Street View loaded");
    } catch {
      setMsg("Address not found");
    }
    setLoading(false);
  };

  const runAutoDetect = async () => {
    if (!streetViewUrl) return setMsg("Load Street View first");
    setLoading(true);
    setMsg("Running AI detection...");
    try {
      const res = await axios.post(`${API}/ai/analyze`, { imageUrl: streetViewUrl });
      setDetected(res.data);
      setMsg("Detection complete");
    } catch {
      setMsg("Detection failed");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Quote</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter address (e.g. 123 Main St, Austin TX)"
        placeholderTextColor="#9ca3af"
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.button} onPress={searchAddress} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? "Searching..." : "Search Address"}
        </Text>
      </TouchableOpacity>

      {streetViewUrl && (
        <View style={styles.streetview}>
          <Image source={{ uri: streetViewUrl }} style={styles.preview} />
          <TouchableOpacity style={styles.button} onPress={runAutoDetect} disabled={loading}>
            <Text style={styles.buttonText}>
              {loading ? "Analyzing..." : "Start Auto Detect"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.msg}>{msg}</Text>

      {detected && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>AI Results</Text>
          <Text style={styles.resultText}>Windows: {detected.windows}</Text>
          <Text style={styles.resultText}>Roof detected: {detected.roofDetected ? "Yes" : "No"}</Text>
        </View>
      )}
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
  input: {
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 16,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16
  },
  streetview: {
    marginVertical: 20
  },
  preview: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    marginBottom: 20
  },
  msg: {
    color: "#fbbf24",
    fontSize: 16,
    marginVertical: 20,
    textAlign: "center"
  },
  results: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 12
  },
  resultTitle: {
    color: "#38bdf8",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10
  },
  resultText: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 8
  }
});
