import React, { useState } from "react";
import { employeeData } from "../../data";

const SortableTable = () => {
  const [data, setData] = useState(employeeData);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [hoveredRow, setHoveredRow] = useState(null);

  const handleSort = (field) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);

    const sorted = [...data].sort((a, b) => {
      if (a[field] < b[field]) return order === "asc" ? -1 : 1;
      if (a[field] > b[field]) return order === "asc" ? 1 : -1;
      return 0;
    });
    setData(sorted);
  };

  const headerStyle = {
    border: "1px solid #aaa",
    padding: "8px",
    backgroundColor: "#eee",
    cursor: "pointer"
  };

  const cellStyle = {
    border: "1px solid #aaa",
    padding: "8px"
  };

  const rowStyle = (i) => ({
    backgroundColor: hoveredRow === i
      ? "#e0fcff"
      : i % 2 === 0 ? "#f2f2f2" : "#fff",
    transition: "background-color 0.2s"
  });

  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th style={headerStyle} onClick={() => handleSort("name")}>Name</th>
          <th style={headerStyle} onClick={() => handleSort("department")}>Department</th>
          <th style={headerStyle} onClick={() => handleSort("salary")}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr
            key={i}
            style={rowStyle(i)}
            onMouseEnter={() => setHoveredRow(i)}
            onMouseLeave={() => setHoveredRow(null)}
          >
            <td style={cellStyle}>{row.name}</td>
            <td style={cellStyle}>{row.department}</td>
            <td style={cellStyle}>{row.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;
