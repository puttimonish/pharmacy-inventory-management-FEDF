function StatsCards({

  total,
  lowStock,
  inventoryValue,
  expiredCount

}) {

  return (

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(4, 1fr)",
        gap: "20px",
        marginBottom: "30px"
      }}
    >

      <div className="card">

        <h3>
          💊 Total Medicines
        </h3>

        <h1>
          {total}
        </h1>

      </div>

      <div className="card">

        <h3>
          ⚠ Low Stock
        </h3>

        <h1>
          {lowStock}
        </h1>

      </div>

      <div className="card">

        <h3>
          💰 Inventory Value
        </h3>

        <h1>
          ₹{inventoryValue}
        </h1>

      </div>

      <div className="card">

        <h3>
          ❌ Expired
        </h3>

        <h1>
          {expiredCount}
        </h1>

      </div>

    </div>

  );

}

export default StatsCards;