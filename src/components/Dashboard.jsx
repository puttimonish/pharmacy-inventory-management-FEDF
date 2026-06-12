

import { useState, useEffect } from "react";

import StatsCards from "./StatsCards";
import MedicineForm from "./MedicineForm";
import MedicineTable from "./MedicineTable";
import WelcomeBanner from "./WelcomeBanner";
import ActivityLog from "./ActivityLog";
import QuickActions from "./QuickActions";
import DeveloperCard from "./DeveloperCard";
import Footer from "./Footer";
import AboutProject from "./AboutProject";
import LiveClock from "./LiveClock";
import StockSummary from "./StockSummary";
import SystemStatus from "./SystemStatus";
import InventoryChart from "./InventoryChart";
import ExportExcel from "./ExportExcel";
import ExportPDF from "./ExportPDF";
function Dashboard({
  onLogout
}) {

  const [medicineName, setMedicineName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] =
  useState("dashboard");

  const [medicines, setMedicines] = useState(() => {
    const savedMedicines =
      localStorage.getItem("medicines");

    return savedMedicines
      ? JSON.parse(savedMedicines)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "medicines",
      JSON.stringify(medicines)
    );
  }, [medicines]);

  const addMedicine = () => {

    if (
      medicineName.trim() === "" ||
      quantity.trim() === "" ||
      category.trim() === "" ||
      expiryDate.trim() === "" ||
      price.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newMedicine = {
      id: Date.now(),
      name: medicineName,
      quantity: quantity,
      category: category,
      expiryDate: expiryDate,
      price: price
    };

    setMedicines([
      ...medicines,
      newMedicine
    ]);

    setMedicineName("");
    setQuantity("");
    setCategory("");
    setExpiryDate("");
    setPrice("");
  };

  const deleteMedicine = (id) => {

    setMedicines(
      medicines.filter(
        medicine =>
          medicine.id !== id
      )
    );

  };

  const editMedicine = (id) => {

    const newName =
      prompt("Enter New Name");

    const newQuantity =
      prompt("Enter New Quantity");

    if (
      newName &&
      newQuantity
    ) {

      setMedicines(

        medicines.map(
          medicine =>

            medicine.id === id

              ? {
                  ...medicine,
                  name: newName,
                  quantity: newQuantity
                }

              : medicine

        )

      );

    }

  };

  const filteredMedicines =

    medicines.filter(
      medicine =>
        medicine.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  const lowStockCount =

    medicines.filter(
      medicine =>
        Number(
          medicine.quantity
        ) < 10
    ).length;

  const expiredCount =

  medicines.filter(
    medicine =>

      new Date(
        medicine.expiryDate
      ) < new Date()

  ).length;
  
  
    const inventoryValue =

    medicines.reduce(

      (total, medicine) =>

        total +
        (
          Number(
            medicine.quantity
          ) *

          Number(
            medicine.price
          )
        ),

      0

    );


    if (
  activePage ===
  "reports"
) {

  return (

    <div
  style={{
    padding:"40px"
  }}
>

  <h1>
    📈 Reports
  </h1>

  <div className="card">

    <h2>
      💊 Total Medicines
    </h2>

    <h1>
      {medicines.length}
    </h1>

  </div>

  <br />

  <div className="card">

    <h2>
      ⚠ Low Stock
    </h2>

    <h1>
      {lowStockCount}
    </h1>

  </div>

  <br />

  <div className="card">

    <h2>
      💰 Inventory Value
    </h2>

    <h1>
      ₹{inventoryValue}
    </h1>

  </div>

  <br />

  <button
    onClick={() =>
      setActivePage(
        "dashboard"
      )
    }
  >
    ← Back
  </button>

</div>
  );
}

if (
  activePage ===
  "settings"
) {

  return (

    <div
  style={{
    padding:"40px"
  }}
>

  <h1>
    ⚙ Settings
  </h1>

  <br />

  <button
    onClick={() => {

      if (
        window.confirm(
          "Delete all medicines?"
        )
      ) {

        setMedicines([]);

      }

    }}
  >
    🗑 Clear Inventory
  </button>

  <br />
  <br />

  <button
    onClick={() =>
      localStorage.clear()
    }
  >
    🧹 Clear Local Storage
  </button>

  <br />
  <br />

  <button
    onClick={() =>
      setActivePage(
        "dashboard"
      )
    }
  >
    ← Back
  </button>

</div>

  );

}

if (
  activePage ===
  "inventory"
) {

  return (

    <div
      style={{
        padding:"40px"
      }}
    >

      <h1>
        📦 Inventory
      </h1>

      <p>
        Manage medicines
      </p>

      <br />

      <ExportExcel
        medicines={
          medicines
        }
      />

<br />
<br />

<ExportPDF

  medicines={
    medicines
  }

  inventoryValue={
    inventoryValue
  }

  lowStockCount={
    lowStockCount
  }

/>
      <br />
      <br />

      <MedicineForm

        medicineName={
          medicineName
        }

        setMedicineName={
          setMedicineName
        }

        quantity={
          quantity
        }

        setQuantity={
          setQuantity
        }

        category={
          category
        }

        setCategory={
          setCategory
        }

        expiryDate={
          expiryDate
        }

        setExpiryDate={
          setExpiryDate
        }

        price={
          price
        }

        setPrice={
          setPrice
        }

        addMedicine={
          addMedicine
        }

      />

      <hr />

      <h2>
        Search Medicine
      </h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <MedicineTable

        medicines={
          filteredMedicines
        }

        editMedicine={
          editMedicine
        }

        deleteMedicine={
          deleteMedicine
        }

      />

      <br />

      <button
        onClick={() =>
          setActivePage(
            "dashboard"
          )
        }
      >
        ← Back
      </button>

    </div>

  );

}
  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh"
      }}
    >

      <div
        style={{
          width: "180px",
          background: "#111827",
          padding: "20px",
          borderRight:
            "1px solid #374151"
        }}
      >

        <h2>
          💊 Pharmacy
        </h2>

        <hr />

<div style={{marginTop:"30px"}}>

<button
  onClick={() =>
    setActivePage(
      "dashboard"
    )
  }
>
  📊 Dashboard
</button>

<br /><br />

<button
  onClick={() =>
    setActivePage(
      "inventory"
    )
  }
>
  📦 Inventory
</button>

<br /><br />

<button
  onClick={() =>
    setActivePage(
      "reports"
    )
  }
>
  📈 Reports
</button>

<br /><br />

<button
  onClick={() =>
    setActivePage(
      "settings"
    )
  }
>
  ⚙ Settings
</button>

<br /><br />

<button
  onClick={onLogout}
>
  🚪 Logout
</button>

</div>

      </div>

      <div
        style={{
          flex: 1,
          padding: "20px",
          fontFamily:
            "Arial, sans-serif"
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            marginBottom: "30px"
          }}
        >

          <div>

            <h1>
              💊 Pharmacy Inventory
            </h1>

            <p>
              Manage medicines efficiently
            </p>

          </div>

<button
  onClick={onLogout}
>
  Logout
</button>

        </div>
<WelcomeBanner />

<LiveClock />
<StockSummary
  medicines={medicines}
/>
<InventoryChart
  medicines={medicines}
/>

<br />
<SystemStatus />
<br />

<br />

<StatsCards
  total={medicines.length}
  lowStock={lowStockCount}
  inventoryValue={inventoryValue}
  expiredCount={expiredCount}
/>

        <MedicineForm
          medicineName={medicineName}
          setMedicineName={setMedicineName}

          quantity={quantity}
          setQuantity={setQuantity}

          category={category}
          setCategory={setCategory}

          expiryDate={expiryDate}
          setExpiryDate={setExpiryDate}

          price={price}
          setPrice={setPrice}

          addMedicine={addMedicine}
        />

        <hr />
<ExportExcel
  medicines={medicines}
/>

<br />
<br />
        <h2>
          Search Medicine
        </h2>

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <br />
        <br />

<MedicineTable
  medicines={filteredMedicines}
  editMedicine={editMedicine}
  deleteMedicine={deleteMedicine}
/>

<br />

<ActivityLog />

<br />

<QuickActions />

<br />

<AboutProject />

<br />

<DeveloperCard />

<Footer />

</div>

</div>

);

}

export default Dashboard;