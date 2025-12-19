import React from "react";

export default function ImageToolsScreen() {
  const tools = [
    "Upload House Photo",
    "Compare Street View vs Photo",
    "Before/After Template",
    "AI Window Overlay",
    "Roof Damage Detection"
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Tools</Text>

      <View style={styles.list}>
        {tools.map((tool, i) => (
          <TouchableOpacity key={i} style={styles.toolItem}>
            <Text style={styles.toolText}>{tool}</Text>
            <Text style={styles.arrow}>→</Text>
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
  list: {
    gap: 16
  },
  toolItem: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  toolText: {
    color: "#e5e7eb",
    fontSize: 16
  },
  arrow: {
    color: "#38bdf8",
    fontSize: 20,
    fontWeight: "bold"
  }
});
