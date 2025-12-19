import React from "react";

const dummyInvoices = [
  { id: "#INV001", customer: "Thompson Residence", amount: "$420", date: "Dec 9", status: "Paid" },
  { id: "#INV002", customer: "Lakeview Condos", amount: "$1,200", date: "Dec 9", status: "Paid" },
  { id: "#INV003", customer: "River Plaza Office", amount: "$2,800", date: "Dec 8", status: "Pending" },
  { id: "#INV004", customer: "Sunset Townhomes", amount: "$680", date: "Dec 8", status: "Overdue" }
];

export default function InvoicesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Invoices</Text>

      <ScrollView style={styles.list}>
        {dummyInvoices.map(inv => (
          <View key={inv.id} style={styles.invoiceItem}>
            <View>
              <Text style={styles.invoiceId}>{inv.id}</Text>
              <Text style={styles.customer}>{inv.customer}</Text>
            </View>
            <View style={styles.right}>
              <Text style={styles.amount}>{inv.amount}</Text>
              <Text style={[styles.status, 
                inv.status === "Paid" ? styles.paid : 
                inv.status === "Pending" ? styles.pending : 
                styles.overdue
              ]}>
                {inv.status}
              </Text>
              <Text style={styles.date}>{inv.date}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Create New Invoice</Text>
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
  invoiceItem: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  invoiceId: {
    color: "#38bdf8",
    fontWeight: "bold",
    fontSize: 18
  },
  customer: {
    color: "#e5e7eb",
    fontSize: 14
  },
  right: {
    alignItems: "flex-end"
  },
  amount: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600"
  },
  status: {
    fontSize: 14,
    fontWeight: "600",
    marginVertical: 4
  },
  paid: { color: "#22c55e" },
  pending: { color: "#f59e0b" },
  overdue: { color: "#f97373" },
  date: {
    color: "#9ca3af",
    fontSize: 12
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
