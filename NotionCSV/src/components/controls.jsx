import React from "react";
import Papa from "papaparse";

export default function Controls({ originalData, data, setData }) {
  const handleDownload = () => {
   const csvData = data.map((book) => {
      return {
        Title: book.title,
        Author: book.author,
        Genre: book.genre,
        PublishedYear: book.year,
        ISBN: book.isbn
      };
    });


    const file = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "books_edited.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setData(JSON.parse(JSON.stringify(originalData)));
  };

  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={handleDownload} disabled={data.length === 0} style={{backgroundColor: '#80808061'}}>
        Download CSV
      </button>
      <button
        onClick={handleReset}
        disabled={originalData.length === 0}
        style={{ marginLeft: "10px", backgroundColor: '#80808061' }}
      >
        Reset All Edits
      </button>
    </div>
  );
}
