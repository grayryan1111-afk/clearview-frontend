import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from "react-native";
import axios from "axios";

const API = "http://localhost:5000";

export default function RoofDetectionScreen() {
  const [address, setAddress] = useState("");
  const [satelliteUrl, setSatelliteUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const detectRoof = async () => {
    if (!address.trim()) return setMsg("Enter address");
    setLoading(true);
    setMsg("Loading satellite + detecting roof...");
    try {
      const coordRes = await axios.post(`${API}/ai/detect-coordinates`, { address });
      const satellite = `https://maps.googleapis.com/maps/api/staticmap?center=\( {coordRes.data.lat}, \){coordRes.data.lng}&zoom=21&size=640x640&maptype=satellite&key=${process.env.GOOGLE_MAPS_API_KEY}`;
      setSatelliteUrl(satellite);

      const detectRes = await axios.post(`${API}/ai/detect-roof`, { imageUrl: satellite });
      setResult(detectRes.data);
      setMsg(detectRes.data.roofDetected ? "Roof detected!" : "No roof detected");
    } catch {
      setMsg("Detection failed");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Roof Detection</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter address"
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.button} onPress={detectRoof} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? "Analyzing..." : "Detect Roof"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.msg}>{msg}</Text>

      {satelliteUrl && (
        <View style={styles.imageSection}>
          <Text style={styles.label}>Satellite View</Text>
          <Image source={{ uri: satelliteUrl }} style={styles.preview} />
        </View>
      )}

      {result && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>Roof Detection Results</Text>
          <Text style={styles.resultText}>Roof detected: {result.roofDetected ? "Yes" : "No"}</Text>
          <Text style={styles.resultText}>Confidence: {result.confidence}</Text>
          <Text style={styles.resultText}>Estimated area: {result.roofAreaSqm} m²</Text>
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
  msg: {
    color: "#fbbf24",
    fontSize: 16,
    marginVertical: 20,
    textAlign: "center"
  },
  imageSection: {
    marginVertical: 20
  },
  label: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 8
  },
  preview: {
    width: "100%",
    height: 300,
    borderRadius: 12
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
