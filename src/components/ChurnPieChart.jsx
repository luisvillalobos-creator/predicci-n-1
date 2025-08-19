import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const ChurnPieChart = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const churnData = [
      {
        label: "Abandono (Sí)",
        value: data.filter((d) => d.Churn === true).length,
      },
      {
        label: "No Abandono (No)",
        value: data.filter((d) => d.Churn === false).length,
      },
    ];

    const width = 300;
    const height = 300;
    const radius = Math.min(width, height) / 2;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const pie = d3.pie()
      .value(d => d.value)
      .sort(null);

    const arc = d3.arc()
      .innerRadius(0)
      .outerRadius(radius);

    const pieData = pie(churnData);

    svg.selectAll('path')
      .data(pieData)
      .join('path')
      .attr('d', arc)
      .attr('fill', d => color(d.data.label))
      .attr('stroke', 'white')
      .style('stroke-width', '2px');

    svg.selectAll('text')
      .data(pieData)
      .join('text')
      .text(d => `${d.data.label}: ${d.data.value}`)
      .attr('transform', d => `translate(${arc.centroid(d)})`)
      .style('text-anchor', 'middle')
      .style('font-size', 12)
      .style('fill', 'white');

  }, [data]);

  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-center mb-4 text-white">Distribución de Abandono</h3>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default ChurnPieChart;
