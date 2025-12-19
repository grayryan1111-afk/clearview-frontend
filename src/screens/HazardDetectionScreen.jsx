import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function HazardDetectionScreen() {
  const [address, setAddress] = useState("");
  const [streetViewUrl, setStreetViewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const detectHazards = async () => {
    if (!address.trim()) return setMsg("Enter address");
    setLoading(true);
    setMsg("Loading Street View + detecting hazards...");
    try {
      const coordRes = await axios.post(`${API}/ai/detect-coordinates`, { address });
      setStreetViewUrl(coordRes.data.streetViewUrl);

      const hazardRes = await axios.post(`${API}/ai/detect-hazards`, { imageUrl: coordRes.data.streetViewUrl });
      setResult(hazardRes.data);
      setMsg(hazardRes.data.hasHazards ? "Hazards detected!" : "No hazards found");
    } catch {
      setMsg("Detection failed");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hazard Detection</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter address"
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.button} onPress={detectHazards} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? "Analyzing..." : "Detect Hazards"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.msg}>{msg}</Text>

      {streetViewUrl && (
        <View style={styles.imageSection}>
          <Text style={styles.imageLabel}>Street View</Text>
          <Image source={{ uri: streetViewUrl }} style={styles.preview} />
        </View>
      )}

      {result && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>Hazard Detection Results</Text>
          <Text style={styles.riskLevel}>Risk Level: {result.riskLevel}</Text>
          <Text style={styles.resultText}>Total Hazards: {result.totalHazards}</Text>
          {result.hazards.length > 0 ? (
            result.hazards.map((h, i) => (
              <Text key={i} style={styles.hazardItem}>
                • {h.type} (confidence: {h.confidence})
              </Text>
            ))
          ) : (
            <Text style={styles.resultText}>No hazards detected</Text>
          )}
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
  imageLabel: {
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
  riskLevel: {
    color: result?.riskLevel === "High" ? "#f97373" : result?.riskLevel === "Medium" ? "#f59e0b" : "#22c55e",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10
  },
  resultText: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 8
  },
  hazardItem: {
    color: "#e5e7eb",
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 4
  }
});
