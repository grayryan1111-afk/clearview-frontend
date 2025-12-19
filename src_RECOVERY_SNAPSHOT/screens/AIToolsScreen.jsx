import React from "react";

const tools = [
  { title: "Auto Window Count", desc: "Detects windows from Street View" },
  { title: "Roof Detection", desc: "Identifies roof type and condition" },
  { title: "Hazard Detection", desc: "Finds chimneys, wires, trees" },
  { title: "Difficulty Score", desc: "Auto-calculates job complexity" },
  { title: "Quote Generator", desc: "Instant quote from address" }
];

export default function AIToolsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Tools</Text>

      <View style={styles.grid}>
        {tools.map((tool, i) => (
          <TouchableOpacity key={i} style={styles.card}>
            <Text style={styles.toolTitle}>{tool.title}</Text>
            <Text style={styles.toolDesc}>{tool.desc}</Text>
            <Text style={styles.launch}>Launch →</Text>
          </TouchableOpacity>
        ))}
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    justifyContent: "space-between"
  },
  card: {
    backgroundColor: "#0f172a",
    padding: 24,
    borderRadius: 16,
    width: "48%",
    minHeight: 160,
    justifyContent: "space-between"
  },
  toolTitle: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "700"
  },
  toolDesc: {
    color: "#9ca3af",
    fontSize: 14
  },
  launch: {
    color: "#38bdf8",
    fontWeight: "600",
    marginTop: 12
  }
});
