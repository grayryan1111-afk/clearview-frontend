import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function AutoDetectScreen() {
  const [address, setAddress] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const runDetection = async () => {
    if (!address.trim()) return setMsg("Enter address");
    setLoading(true);
    setMsg("Running AI detection...");
    try {
      const res = await axios.post(`${API}/ai/analyze-streetview`, { address });
      setResults(res.data);
      setMsg("Detection complete");
    } catch {
      setMsg("Failed");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auto Detect</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter address"
        placeholderTextColor="#9ca3af"
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.button} onPress={runDetection} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? "Detecting..." : "Run Detection"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.msg}>{msg}</Text>

      {results && (
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Detection Summary</Text>
          <Text style={styles.summaryText}>Windows: {results.windows}</Text>
          <Text style={styles.summaryText}>Floors: {results.floors}</Text>
          <Text style={styles.summaryText}>Hazards: {results.hazards.join(", ") || "none"}</Text>
          <TouchableOpacity style={styles.applyButton}>
            <Text style={styles.applyText}>Apply to Quote</Text>
          </TouchableOpacity>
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
  summary: {
    backgroundColor: "#0f172a",
    padding: 24,
    borderRadius: 16,
    marginTop: 20
  },
  summaryTitle: {
    color: "#38bdf8",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12
  },
  summaryText: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 8
  },
  applyButton: {
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20
  },
  applyText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 16
  }
});
