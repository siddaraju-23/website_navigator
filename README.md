# website_navigator

The Website Navigator is a full-stack web application built using the MERN stack that allows users to upload an Excel or CSV file containing website URLs and navigate through them seamlessly inside the application.

It provides a smooth dashboard UI where users can view websites in an iframe and switch between them using navigation controls.

Features

1. Upload Excel (.xlsx, .xls) or CSV (.csv) files
2. Extract URLs from uploaded files (backend parsing)
3. Display websites inside the app using an iframe
   4.Previous / Next navigation between websites
4. Dashboard UI with stats (Total URLs, Current Index, Remaining)
5. Loader while uploading files
   7.Fully responsive design (mobile + desktop)
   8.Fallback: Open website in new tab

Tech Stack

Frontend

React.js (Vite)
TailwindCSS
Axios

Backend

Node.js
Express.js
Multer (file upload)
XLSX (Excel parsing)
csv-parser (CSV parsing)

Setup Instructions

1. Clone Repository
   git clone https://github.com/siddaraju-23/website_navigator/tree/main

cd website-navigator

2. Backend Setup
   cd server
   npm install
   npm run dev

Backend runs at:

http://localhost:5000

3. Frontend Setup
   cd client
   npm install
   npm run dev

Frontend runs at:
since I have used vite for frontend
http://localhost:5173
