function MedicineTable({

  medicines,
  editMedicine,
  deleteMedicine

}) {

  return (

    <table
      width="100%"
    >

      <thead>

        <tr>

          <th>Medicine</th>

          <th>Qty</th>

          <th>Category</th>

          <th>Expiry</th>

          <th>Price</th>

          <th>Status</th>

          <th>Actions</th>

        </tr>

      </thead>

      <tbody>

        {

          medicines.map(
            medicine => (

              <tr
                key={medicine.id}
              >

                <td>
                  {medicine.name}
                </td>

                <td>
                  {medicine.quantity}
                </td>

                <td>
                  {medicine.category}
                </td>

                <td>
                  {medicine.expiryDate}
                </td>

                <td>
                  ₹{medicine.price}
                </td>

                <td>

                  {

                    (() => {

                      const today =
                        new Date();

                      const expiry =
                        new Date(
                          medicine.expiryDate
                        );

                      const difference =

                        Math.ceil(

                          (
                            expiry - today
                          ) /

                          (
                            1000 *
                            60 *
                            60 *
                            24
                          )

                        );

                      if (
                        difference < 0
                      ) {

                        return "❌ Expired";

                      }

                      if (
                        difference <= 30
                      ) {

                        return "⚠ Expiring Soon";

                      }

                      if (
                        Number(
                          medicine.quantity
                        ) < 10
                      ) {

                        return "🟡 Low Stock";

                      }

                      return "✅ Safe";

                    })()

                  }

                </td>

                <td>

                  <button
                    onClick={() =>
                      editMedicine(
                        medicine.id
                      )
                    }
                  >
                    Edit
                  </button>

                  {" "}

                  <button
                    onClick={() =>
                      deleteMedicine(
                        medicine.id
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            )
          )

        }

      </tbody>

    </table>

  );

}

export default MedicineTable;