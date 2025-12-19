import React, { useState } from "react";

const services = [
  { name: "Window Cleaning", desc: "Interior & exterior", price: "12" },
  { name: "Gutter Cleaning", desc: "Full debris removal", price: "1.8" },
  { name: "Pressure Washing", desc: "Driveways & siding", price: "0.45" },
  { name: "Roof Cleaning", desc: "Soft wash moss removal", price: "0.65" },
  { name: "Solar Panel Cleaning", desc: "Maximize energy output", price: "2.5" }
];

export default function ServicesScreen() {
  const [servicePrices, setServicePrices] = useState(services);

  const updatePrice = (index, price) => {
    const updated = [...servicePrices];
    updated[index].price = price;
    setServicePrices(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Services & Pricing</Text>

      {servicePrices.map((service, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.serviceDesc}>{service.desc}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Price:</Text>
            <TextInput
              style={styles.priceInput}
              keyboardType="decimal-pad"
              value={service.price}
              onChangeText={(text) => updatePrice(index, text)}
            />
            <Text style={styles.unit}>/ {service.name.includes("Gutter") ? "ft" : service.name.includes("Pressure") ? "sqft" : "window"}</Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.saveButton}>
        <Text style={styles.saveText}>Save Pricing</Text>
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
  card: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20
  },
  serviceName: {
    color: "#38bdf8",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8
  },
  serviceDesc: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 16
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  priceLabel: {
    color: "#e5e7eb",
    fontSize: 16
  },
  priceInput: {
    backgroundColor: "#1e293b",
    color: "#e5e7eb",
    padding: 12,
    borderRadius: 12,
    width: 100,
    textAlign: "center"
  },
  unit: {
    color: "#9ca3af",
    fontSize: 16
  },
  saveButton: {
    backgroundColor: "#38bdf8",
    padding: 18,
    borderRadius: 12,
    alignItems: "center"
  },
  saveText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 18
  }
});
