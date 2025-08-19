import React from "react";

const ChurnTable = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  }

  const churnedCustomers = data.filter(d => d.Churn === true);

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-xl font-bold mb-2 text-center text-white">
        Detalles de Clientes que Abandonaron ({churnedCustomers.length})
      </h2>
      <table className="min-w-full bg-slate-800 text-white rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-slate-700">
            <th className="px-4 py-2 text-left">ID de cliente</th>
            <th className="px-4 py-2 text-left">Género</th>
            <th className="px-4 py-2 text-left">Cargos mensuales</th>
            <th className="px-4 py-2 text-left">Tiempo (meses)</th>
            <th className="px-4 py-2 text-left">Contrato</th>
          </tr>
        </thead>
        <tbody>
          {churnedCustomers.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-400">
                No hay clientes que coincidan con los filtros.
              </td>
            </tr>
          ) : (
            churnedCustomers.map((customer) => (
              <tr key={customer.customerID} className="border-t border-slate-700 hover:bg-slate-700">
                <td className="px-4 py-2">{customer.customerID}</td>
                <td className="px-4 py-2">{customer.gender}</td>
                <td className="px-4 py-2">${customer.MonthlyCharges.toFixed(2)}</td>
                <td className="px-4 py-2">{customer.tenure}</td>
                <td className="px-4 py-2">{customer.Contract}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ChurnTable;

