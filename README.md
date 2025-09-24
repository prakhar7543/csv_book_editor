# CSV Data Editor

A React-based project to upload, display, and edit CSV data in a clean table format.  
This project allows users to upload a CSV file, view its content in a table, and edit any cell inline by double-clicking.

---

## 🚀 Features
- Upload a CSV file (with headers: **id, title, author, genre, year, isbn**).
- Display CSV data in a responsive table.
- Inline editing of cells on double-click.
- Auto-save cell value after editing.
- Sample CSV file with 100 rows included for testing.

---

## 🛠️ Tech Stack
- **React.js**
- **PapaParse** (CSV parsing)
- **JavaScript (ES6+)**
- **HTML5 & CSS3**

---

## 📂 Project Structure

/src
├── App.js
├── CSVUploader.jsx
├── DataTable.jsx
└── index.js
/public
└── sample.csv
README.md


---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/csv-data-editor.git
   cd csv-data-editor
   
2. Install dependencies:   
    npm install

3. Start the development server:
   npm run dev

4. Open in your browser:
  http://localhost:5173

 ## 📖 Usage

Click Upload CSV and select your CSV file.

The table will render automatically with rows and columns.

Double-click any cell to edit its value.

Click outside the cell (blur) to save changes.

Try with the provided sample.csv (100 rows).

## 📊 Sample CSV

A sample file with 100 books is included at:

/public/sample.csv

Example (first 3 rows of data):

id,title,author,genre,year,isbn
1,The Silent Patient,Alex Michaelides,Thriller,2019,9781250301697
2,Atomic Habits,James Clear,Self-help,2018,9780735211292
3,Educated,Tara Westover,Memoir,2018,9780399590504

📜 License

This project is for assignment/demo purposes only.
