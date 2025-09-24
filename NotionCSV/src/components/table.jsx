import React, { useState } from "react";

export default function Table({ data, setData }) {
  
  const [editingCell, setEditingCell] = useState({ row: null, col: null });

  
  const handleChange = (e, rowIndex, col) => {
    
    const newData = [...data];
    newData[rowIndex][col] = e.target.value; 
    setData(newData); 
  };

  if (!data || data.length === 0) {
    return <p style={{fontSize: 'larger', marginTop: '30px'}}>No data to display</p>;
  }

  return (
    <table border="1" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Year</th>
          <th>ISBN</th>
        </tr>
      </thead>
      <tbody>
        {data.map((book, rowIndex) => {
          return (
            <tr key={book.id}>
              {/* ID cell */}
              <td>{book.id}</td>

              {/* Title cell */}
              <td
                onDoubleClick={() =>
                  setEditingCell({ row: rowIndex, col: "title" })
                }
              >
                {editingCell.row === rowIndex && editingCell.col === "title" ? (
                  <input
                    autoFocus
                    value={book.title}
                    onChange={(e) => handleChange(e, rowIndex, "title")}
                    onBlur={() => setEditingCell({ row: null, col: null })}
                  />
                ) : (
                  book.title
                )}
              </td>

              {/* Author cell */}
              <td
                onDoubleClick={() =>
                  setEditingCell({ row: rowIndex, col: "author" })
                }
              >
                {editingCell.row === rowIndex && editingCell.col === "author" ? (
                  <input
                    autoFocus
                    value={book.author}
                    onChange={(e) => handleChange(e, rowIndex, "author")}
                    onBlur={() => setEditingCell({ row: null, col: null })}
                  />
                ) : (
                  book.author
                )}
              </td>

              {/* Genre cell */}
              <td
                onDoubleClick={() =>
                  setEditingCell({ row: rowIndex, col: "genre" })
                }
              >
                {editingCell.row === rowIndex && editingCell.col === "genre" ? (
                  <input
                    autoFocus
                    value={book.genre}
                    onChange={(e) => handleChange(e, rowIndex, "genre")}
                    onBlur={() => setEditingCell({ row: null, col: null })}
                  />
                ) : (
                  book.genre
                )}
              </td>

              {/* Year cell */}
              <td
                onDoubleClick={() =>
                  setEditingCell({ row: rowIndex, col: "year" })
                }
              >
                {editingCell.row === rowIndex && editingCell.col === "year" ? (
                  <input
                    autoFocus
                    value={book.year}
                    onChange={(e) => handleChange(e, rowIndex, "year")}
                    onBlur={() => setEditingCell({ row: null, col: null })}
                  />
                ) : (
                  book.year
                )}
              </td>

              {/* ISBN cell */}
              <td
                onDoubleClick={() =>
                  setEditingCell({ row: rowIndex, col: "isbn" })
                }
              >
                {editingCell.row === rowIndex && editingCell.col === "isbn" ? (
                  <input
                    autoFocus
                    value={book.isbn}
                    onChange={(e) => handleChange(e, rowIndex, "isbn")}
                    onBlur={() => setEditingCell({ row: null, col: null })}
                  />
                ) : (
                  book.isbn
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
