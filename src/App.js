import React, { useEffect, useState, useMemo } from "react";
import * as d3 from "d3";
import KPIs from "./components/KPIs";
import PieChart from "./components/ChurnPieChart";
import BarChart from "./components/BarChart";
import ChurnTable from "./components/ChurnTable";
import LandingPage from "./components/LandingPage";

// Function to preprocess CSV data.
// Converts string values to correct data types (numbers and booleans).
const processData = (csvData) => {
  return csvData.map((d) => ({
    ...d,
    // The '+' prefix converts the string to a number.
    tenure: +d.tenure,
    MonthlyCharges: +d.MonthlyCharges,
    // Handle empty values in TotalCharges, assigning 0 if no value exists.
    TotalCharges: d.TotalCharges ? +d.TotalCharges : 0,
    // Converts the 'Churn' column to a boolean value: 'Yes' -> true, 'No' -> false.
    Churn: d.Churn === "Yes",
  }));
};

function App() {
  const [data, setData] = useState([]);
  const [contractFilter, setContractFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [view, setView] = useState("landing");

  // Hook to load the CSV file once on component mount.
  useEffect(() => {
    d3.csv(process.env.PUBLIC_URL + "/telco_churn.csv").then((csvData) => {
      const processedData = processData(csvData);
      setData(processedData);
    });
  }, []);

  // Hook to optimize filtering. Only recalculates filtered data when
  // 'data', 'contractFilter', or 'genderFilter' change.
  const filteredData = useMemo(() => {
    return data.filter((d) => {
      const contractMatch =
        contractFilter === "All" || d.Contract === contractFilter;
      const genderMatch = genderFilter === "All" || d.gender === genderFilter;
      return contractMatch && genderMatch;
    });
  }, [data, contractFilter, genderFilter]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-inter">
      {view === "landing" ? (
        <LandingPage onStart={() => setView("dashboard")} />
      ) : (
        <div className="p-6">
          <h1 className="text-3xl font-bold text-center mb-8 text-amber-300">
            📊 Panel de control de abandono
          </h1>

          <div className="flex flex-wrap justify-center space-x-4 mb-6">
            <select
              className="bg-slate-800 text-slate-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
              value={contractFilter}
              onChange={(e) => setContractFilter(e.target.value)}
            >
              <option value="All">Todos los contratos</option>
              <option value="Month-to-month">Month-to-month</option>
              <option value="One year">One year</option>
              <option value="Two year">Two year</option>
            </select>
            <select
              className="bg-slate-800 text-slate-100 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              <option value="All">Todos los géneros</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <KPIs data={filteredData} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <PieChart data={filteredData} />
            <BarChart data={filteredData} />
          </div>

          <div className="mt-6">
            <ChurnTable data={filteredData} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
