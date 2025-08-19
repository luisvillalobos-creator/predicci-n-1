import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#ff6b6b", "#4ecdc4"]; // Rojo para "Yes", Verde/Azul para "No"

const ChurnPieChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const churnYes = data.filter(d => d.Churn === "Yes").length;
  const churnNo = data.filter(d => d.Churn === "No").length;

  const chartData = [
    { name: "Clientes que Abandonaron", value: churnYes },
    { name: "Clientes que se Quedaron", value: churnNo },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow">
      <h2 className="text-lg font-bold text-center mb-4">Distribución de Abandono</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            dataKey="value"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChurnPieChart;
