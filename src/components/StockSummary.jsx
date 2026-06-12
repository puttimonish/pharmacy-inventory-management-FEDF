function StockSummary({ medicines }) {

  const totalUnits =

    medicines.reduce(

      (sum, medicine) =>

        sum +
        Number(
          medicine.quantity
        ),

      0

    );

  const averagePrice =

    medicines.length > 0

      ?

      (
        medicines.reduce(

          (sum, medicine) =>

            sum +
            Number(
              medicine.price
            ),

          0

        )

        /

        medicines.length

      ).toFixed(2)

      :

      0;

  return (

    <div
      className="card"
    >

      <h2>
        📊 Stock Summary
      </h2>

      <p>
        📦 Total Units:
        {totalUnits}
      </p>

      <p>
        💰 Average Price:
        ₹{averagePrice}
      </p>

      <p>
        💊 Products:
        {medicines.length}
      </p>

    </div>

  );

}

export default StockSummary;