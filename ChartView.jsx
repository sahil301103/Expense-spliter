import { Pie } from "react-chartjs-2";
import "chart.js/auto";

export default function ChartView({ members, expenses }) {
  const data = members.map((m) =>
    expenses
      .filter((e) => e.paidBy === m)
      .reduce((sum, e) => sum + e.amount, 0)
  );

  const colors = [
    "#ff6b6b", // coral red
    "#feca57", // yellow
    "#48dbfb", // sky blue
    "#1dd1a1", // teal green
    "#5f27cd", // purple
    "#ff9ff3", // pink
    "#54a0ff", // blue
    "#00d2d3", // cyan
  ];

  return (
    <div className="card">
      <h4>Spending Distribution</h4>
      <Pie
        data={{
          labels: members,
          datasets: [
            {
              data,
              backgroundColor: colors.slice(0, members.length),
              borderWidth: 0, // removes dark borders
              hoverOffset: 12,
            },
          ],
        }}
        options={{
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "#ffffff",
                font: {
                  size: 13,
                },
              },
            },
          },
        }}
      />
    </div>
  );
}
