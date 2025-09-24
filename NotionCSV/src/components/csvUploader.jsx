import React from "react";
import Papa from "papaparse";

export default function CSVUploader({ setOriginalData, setData }) {
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const rows = results.data;
        const cleanedData = [];
        for (let i = 0; i < rows.length; i++) {
          const row = rows[i];
          cleanedData.push({
            id: i + 1,
            title: row.Title || "",
            author: row.Author || "",
            genre: row.Genre || "",
            year: row.PublishedYear || "",
            isbn: row.ISBN || "",
          });
        }
        setOriginalData(cleanedData);
        setData(JSON.parse(JSON.stringify(cleanedData)));
      },
    });
  };

  const generateSample = () => {
    const books = [];
    const genres = ["Fiction", "Non-Fiction", "Mystery", "Sci-Fi", "Romance"];
    for (let i = 1; i <= 10; i++) {
      books.push({
        id: i,
        title: "Book " + i,
        author: "Author " + i,
        genre: genres[(i - 1) % genres.length],
        year: 2000,
        isbn: "ISBN-" + i,
      });
    }
    setOriginalData(books);
    setData(JSON.parse(JSON.stringify(books)));
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      <button onClick={generateSample} style={{ marginLeft: "10px", backgroundColor: '#80808061' }}>
        Generate 10 Sample Books
      </button>
    </div>
  );
}
