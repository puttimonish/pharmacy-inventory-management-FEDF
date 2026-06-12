import * as XLSX from "xlsx";

function ExportExcel({
  medicines
}) {

  const exportFile = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(
        medicines
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Medicines"
    );

    XLSX.writeFile(
      workbook,
      "Pharmacy_Inventory.xlsx"
    );

  };

  return (

    <button
      onClick={exportFile}
    >
      📄 Export Excel
    </button>

  );

}

export default ExportExcel;