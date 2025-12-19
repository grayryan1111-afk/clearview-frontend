import React from "react";

const dummyProjects = [
  { id: "#P001", name: "Downtown Office Complex", buildings: 5, total: "$8,400", status: "In Progress" },
  { id: "#P002", name: "Riverside Apartments", buildings: 3, total: "$5,200", status: "Quoted" },
  { id: "#P003", name: "Tech Campus", buildings: 8, total: "$15,600", status: "Scheduled" },
  { id: "#P004", name: "Harbor View Strata", buildings: 4, total: "$7,800", status: "Completed" }
];

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Commercial Projects</Text>

      <ScrollView style={styles.list}>
        {dummyProjects.map(proj => (
          <View key={proj.id} style={styles.projectItem}>
            <View>
              <Text style={styles.projectId}>{proj.id}</Text>
              <Text style={styles.projectName}>{proj.name}</Text>
              <Text style={styles.projectDetails}>{proj.buildings} buildings • {proj.status}</Text>
            </View>
            <Text style={styles.projectTotal}>{proj.total}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>+ New Project</Text>
      </TouchableOpacity>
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
    flex: 1,
    marginBottom: 20
  },
  projectItem: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  projectId: {
    color: "#38bdf8",
    fontWeight: "bold",
    fontSize: 18
  },
  projectName: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600"
  },
  projectDetails: {
    color: "#9ca3af",
    fontSize: 14
  },
  projectTotal: {
    color: "#e5e7eb",
    fontSize: 20,
    fontWeight: "700"
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 18,
    borderRadius: 12,
    alignItems: "center"
  },
  buttonText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 18
  }
});
