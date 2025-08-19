import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const BarChart = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const contracts = ["Month-to-month", "One year", "Two year"];
    const chartData = contracts.map((contract) => {
      const total = data.filter((d) => d.Contract === contract).length;
      const churned = data.filter(
        (d) => d.Contract === contract && d.Churn === true
      ).length;
      const stayed = total - churned;
      return {
        name: contract,
        "Abandono": churned,
        "Se Quedaron": stayed,
      };
    });

    const margin = { top: 20, right: 30, bottom: 40, left: 40 };
    const width = 450 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .domain(chartData.map((d) => d.name))
      .range([0, width])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(chartData, (d) => Math.max(d["Abandono"], d["Se Quedaron"]))])
      .nice()
      .range([height, 0]);

    svg
      .append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x));

    svg.append("g").call(d3.axisLeft(y));

    svg
      .selectAll(".bar-abandono")
      .data(chartData)
      .join("rect")
      .attr("class", "bar-abandono")
      .attr("x", (d) => x(d.name))
      .attr("y", (d) => y(d["Abandono"]))
      .attr("width", x.bandwidth() / 2)
      .attr("height", (d) => height - y(d["Abandono"]))
      .attr("fill", "#ff6b6b");

    svg
      .selectAll(".bar-se-quedaron")
      .data(chartData)
      .join("rect")
      .attr("class", "bar-se-quedaron")
      .attr("x", (d) => x(d.name) + x.bandwidth() / 2)
      .attr("y", (d) => y(d["Se Quedaron"]))
      .attr("width", x.bandwidth() / 2)
      .attr("height", (d) => height - y(d["Se Quedaron"]))
      .attr("fill", "#4ecdc4");

  }, [data]);

  return (
    <div className="bg-slate-800 p-4 rounded-2xl shadow">
      <h2 className="text-lg font-bold text-center mb-4 text-white">
        Abandono por tipo de contrato
      </h2>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default BarChart;
