import React from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function QuoteSummaryScreen({ route }) {
  const quote = route?.params?.quote || { address: "123 Main St", windows: 24, gutterFeet: 180, pressureSqft: 800, extraFees: 100 };
  const branding = { companyName: "Clearview Cleaning", logoUrl: "https://example.com/logo.png", primaryColor: "#38bdf8" };

  const total = quote.windows * 12 + (quote.gutterFeet || 0) * 1.8 + (quote.pressureSqft || 0) * 0.45 + (quote.extraFees || 0);

  const generatePDF = async () => {
    try {
      const res = await axios.post(`${API}/pdf/generate-pdf`, { quote, branding }, { responseType: "blob" });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = "clearview-quote.pdf";
      a.click();
    } catch {
      alert("PDF failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quote Summary</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{quote.address}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Services</Text>
        <Text style={styles.line}>Windows: {quote.windows} × $12 = ${(quote.windows * 12).toFixed(2)}</Text>
        {quote.gutterFeet > 0 && <Text style={styles.line}>Gutter: ${(quote.gutterFeet * 1.8).toFixed(2)}</Text>}
        {quote.pressureSqft > 0 && <Text style={styles.line}>Pressure: ${(quote.pressureSqft * 0.45).toFixed(2)}</Text>}
        {quote.extraFees > 0 && <Text style={styles.line}>Extra: ${quote.extraFees.toFixed(2)}</Text>}
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={generatePDF}>
        <Text style={styles.buttonText}>Export Branded PDF</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617", padding: 20 },
  title: { color: "#e5e7eb", fontSize: 28, fontWeight: "700", marginBottom: 30 },
  card: { backgroundColor: "#0f172a", padding: 20, borderRadius: 16, marginBottom: 20 },
  label: { color: "#9ca3af", fontSize: 14, marginBottom: 8 },
  value: { color: "#e5e7eb", fontSize: 18, fontWeight: "600" },
  line: { color: "#e5e7eb", fontSize: 16, marginBottom: 8 },
  totalCard: { backgroundColor: "#0f172a", padding: 30, borderRadius: 16, alignItems: "center", marginVertical: 30 },
  totalLabel: { color: "#9ca3af", fontSize: 16 },
  totalPrice: { color: "#38bdf8", fontSize: 42, fontWeight: "800" },
  button: { backgroundColor: "#38bdf8", padding: 18, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#000", fontWeight: "600", fontSize: 18 }
});
