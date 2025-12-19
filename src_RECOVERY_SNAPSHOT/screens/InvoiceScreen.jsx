import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

export default function InvoiceScreen() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <div style={{ padding: 40 }}>No invoice data</div>;
  }

  const {
    service,
    propertyType,
    address,

    // Window cleaning
    windows,
    floors,
    access,
    cleaningPrice,

    sealCondition,
    includeCaulking,
    affectedWindows,
    caulkingRate,
    caulkingPrice,

    problemPrice,

    // Pressure washing
    areaSqFt,
    surfaceType,
    pressurePrice,

    total,
  } = state;

  const invoiceNumber = `CV-${Date.now()}`;

  function downloadPDF() {
    const doc = new jsPDF();
    let y = 20;

    /* Header */
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("INVOICE", 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice #: ${invoiceNumber}`, 14, y);
    y += 6;
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, y);
    y += 10;

    /* Company */
    doc.setFont("helvetica", "bold");
    doc.text("Clearview Property Services", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text("Professional Window & Exterior Cleaning", 14, y);
    y += 10;

    /* Client */
    doc.setFont("helvetica", "bold");
    doc.text("Billed To", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.text(address || "-", 14, y);
    y += 6;
    doc.text(
      propertyType === "commercial" ? "Commercial / Strata" : "Residential",
      14,
      y
    );
    y += 10;

    /* Line items */
    doc.setFont("helvetica", "bold");
    doc.text("Line Items", 14, y);
    y += 6;
    doc.setFont("helvetica", "normal");

    if (service === "window_cleaning") {
      doc.text(`Window Cleaning — $${cleaningPrice}`, 14, y);
      y += 6;

      if (includeCaulking && caulkingPrice > 0) {
        doc.text(
          `Re-Caulking (${affectedWindows} windows @ $${caulkingRate}) — $${caulkingPrice}`,
          14,
          y
        );
        y += 6;
      }

      if (problemPrice > 0) {
        doc.text(`Problem Window Add-ons — $${problemPrice}`, 14, y);
        y += 6;
      }
    }

    if (service === "pressure_washing") {
      doc.text(
        `Pressure Washing (${surfaceType}, ${areaSqFt} sq ft) — $${pressurePrice}`,
        14,
        y
      );
      y += 6;
    }

    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`TOTAL DUE: $${total}`, 14, y);
    y += 10;

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      "Payment due upon completion unless otherwise agreed. Pricing subject to on-site verification.",
      14,
      y
    );

    doc.save(`Clearview-Invoice-${invoiceNumber}.pdf`);
  }

  return (
    <div style={styles.page}>
      <h1>Invoice</h1>

      <div style={styles.box}>
        <div><strong>Address:</strong> {address}</div>
        <div>
          <strong>Property Type:</strong>{" "}
          {propertyType === "commercial" ? "Commercial / Strata" : "Residential"}
        </div>
      </div>

      <div style={styles.box}>
        <h3>Line Items</h3>

        {service === "window_cleaning" && (
          <>
            <Line label="Window Cleaning" value={cleaningPrice} />

            {includeCaulking && caulkingPrice > 0 && (
              <Line
                label={`Re-Caulking (${affectedWindows} × $${caulkingRate})`}
                value={caulkingPrice}
              />
            )}

            {problemPrice > 0 && (
              <Line label="Problem Window Add-ons" value={problemPrice} />
            )}
          </>
        )}

        {service === "pressure_washing" && (
          <Line
            label={`Pressure Washing (${surfaceType}, ${areaSqFt} sq ft)`}
            value={pressurePrice}
          />
        )}

        <div style={styles.totalRow}>
          <strong>Total Due</strong>
          <strong>${total}</strong>
        </div>
      </div>

      <button style={styles.primary} onClick={downloadPDF}>
        Download Invoice PDF
      </button>

      <button style={styles.secondary} onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div style={styles.row}>
      <span>{label}</span>
      <span>${value}</span>
    </div>
  );
}

const styles = {
  page: { padding: 40, maxWidth: 650 },

  box: {
    padding: 20,
    borderRadius: 16,
    border: "1px solid #ddd",
    marginBottom: 20,
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0",
    borderBottom: "1px dashed #ddd",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 12,
    fontSize: 20,
    fontWeight: 900,
  },

  primary: {
    width: "100%",
    padding: 16,
    borderRadius: 14,
    background: "#2563eb",
    color: "#fff",
    fontWeight: 800,
    border: "none",
    marginBottom: 12,
  },

  secondary: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "1px solid #ccc",
    background: "#f9fafb",
  },
};
