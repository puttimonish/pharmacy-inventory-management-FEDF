import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function InventoryChart({
  medicines
}) {

  const data =

    medicines.map(
      medicine => ({

        name:
          medicine.name,

        value:
          Number(
            medicine.quantity
          )

      })
    );

  const COLORS = [

    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4"

  ];

  return (

    <div
      className="card"
    >

      <h2>
        📊 Inventory Distribution
      </h2>

      <div
        style={{
          width:"100%",
          height:"350px"
        }}
      >

        <ResponsiveContainer>

          <PieChart>

            <Pie

              data={data}

              dataKey="value"

              nameKey="name"

              outerRadius={120}

              label

            >

              {

                data.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell

                      key={index}

                      fill={
                        COLORS[
                          index %
                          COLORS.length
                        ]
                      }

                    />

                  )
                )

              }

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default InventoryChart;