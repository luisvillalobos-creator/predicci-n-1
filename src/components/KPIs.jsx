import React from "react";

const KPIs = ({ data }) => {
  if (!data || data.length === 0) return null;

  const total = data.length;
  const churned = data.filter(d => d.Churn === true).length;
  const churnRate = ((churned / total) * 100).toFixed(1);

  const revenueAtRisk = data
    .filter(d => d.Churn === true)
    .reduce((acc, d) => acc + d.MonthlyCharges, 0)
    .toFixed(2);

  const avgTenure = (
    data.reduce((acc, d) => acc + d.tenure, 0) / total
  ).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6">
      <div className="bg-slate-800 text-cyan-300 p-4 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Total Clientes</h3>
        <p className="text-2xl">{total}</p>
      </div>
      <div className="bg-slate-800 text-cyan-300 p-4 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Tasa de Abandono</h3>
        <p className="text-2xl">{churnRate}%</p>
      </div>
      <div className="bg-slate-800 text-cyan-300 p-4 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Ingresos en Riesgo</h3>
        <p className="text-2xl">${revenueAtRisk}</p>
      </div>
      <div className="bg-slate-800 text-cyan-300 p-4 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Promedio Meses</h3>
        <p className="text-2xl">{avgTenure}</p>
      </div>
    </div>
  );
};

export default KPIs;

