import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ExportPDF({
  medicines,
  inventoryValue,
  lowStockCount
}) {

  const generatePDF = () => {

    const doc =
      new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "Pharmacy Inventory Report",
      14,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Total Medicines: ${medicines.length}`,
      14,
      35
    );

    doc.text(
      `Low Stock: ${lowStockCount}`,
      14,
      45
    );

    doc.text(
      `Inventory Value: ₹${inventoryValue}`,
      14,
      55
    );

    autoTable(
      doc,
      {
        startY: 70,

        head: [[
          "Medicine",
          "Qty",
          "Category",
          "Expiry",
          "Price"
        ]],

        body:

          medicines.map(
            medicine => [

              medicine.name,

              medicine.quantity,

              medicine.category,

              medicine.expiryDate,

              medicine.price

            ]
          )

      }
    );

    doc.save(
      "Pharmacy_Report.pdf"
    );

  };

  return (

    <button
      onClick={
        generatePDF
      }
    >
      📄 Export PDF
    </button>

  );

}

export default ExportPDF;