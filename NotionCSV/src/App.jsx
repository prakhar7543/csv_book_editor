import React, { useState } from "react";
import CSVUploader from "./components/csvUploader";
import Table from "./components/table";
import Controls from "./components/controls";
import "./App.css";

export default function App() {
  const [originalData, setOriginalData] = useState([]);
  const [data, setData] = useState([]);

  return (
    <div className="container">
      <h1>Notion Book</h1>
      <CSVUploader setOriginalData={setOriginalData} setData={setData} />
      <Controls originalData={originalData} data={data} setData={setData} />
      <Table data={data} setData={setData} />
    </div>
  );
}
