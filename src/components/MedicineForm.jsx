function MedicineForm({

  medicineName,
  setMedicineName,

  quantity,
  setQuantity,

  category,
  setCategory,

  expiryDate,
  setExpiryDate,

  price,
  setPrice,

  addMedicine

}) {

  return (

    <div>

      <h2>
        Add Medicine
      </h2>

      <input
        type="text"
        placeholder="Medicine Name"
        value={medicineName}
        onChange={(e) =>
          setMedicineName(
            e.target.value
          )
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) =>
          setQuantity(
            e.target.value
          )
        }
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      >

        <option value="">
          Select Category
        </option>

        <option value="Tablet">
          Tablet
        </option>

        <option value="Capsule">
          Capsule
        </option>

        <option value="Syrup">
          Syrup
        </option>

        <option value="Injection">
          Injection
        </option>

      </select>

      <br /><br />

      <input
        type="date"
        value={expiryDate}
        onChange={(e) =>
          setExpiryDate(
            e.target.value
          )
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(
            e.target.value
          )
        }
      />

      <br /><br />

      <button
        onClick={addMedicine}
      >
        Add Medicine
      </button>

    </div>

  );

}

export default MedicineForm;