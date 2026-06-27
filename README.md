# PerfectHomes.com 🏡

PerfectHomes is a modern, responsive real estate web application built to help users discover premium properties in Hyderabad and Bangalore. 

Inspired by platforms like MagicBricks and Naukri, PerfectHomes offers a seamless property search experience with rich aesthetics, dynamic filtering, and detailed property views.

## Features ✨

- **Dynamic Search:** Filter properties by City (Hyderabad/Bangalore), Type (Rent/Buy), and Max Budget.
- **Detailed Property Views:** Click on any property to see a full-page view with high-quality images, comprehensive descriptions, and specific amenities (Beds, Baths, Sqft).
- **Premium Aesthetics:** Built with custom Vanilla CSS featuring glassmorphism elements, modern typography (Outfit font), and a curated dark/light UI palette.
- **Mock Data Engine:** Automatically seeds a local SQLite database with 40 realistic property listings (20 per city) so you can start testing immediately.

## Tech Stack 🛠️

- **Frontend:** React, Vite, React Router, Vanilla CSS, Lucide React (Icons).
- **Backend:** FastAPI, Python, SQLAlchemy.
- **Database:** SQLite.

## Project Structure 📁

```text
perfecthomes/
├── backend/                  # FastAPI Application
│   ├── main.py               # API routes and server config
│   ├── models.py             # SQLAlchemy database models
│   ├── database.py           # SQLite connection setup
│   ├── seed_db.py            # Script to generate 40 mock properties
│   └── requirements.txt      # Python dependencies
└── frontend/                 # React Application (Vite)
    ├── src/
    │   ├── components/       # Reusable UI components (PropertyCard)
    │   ├── pages/            # Page layouts (HomePage, PropertyDetailsPage)
    │   ├── App.jsx           # Main React Router configuration
    │   └── index.css         # Global styles and design system
    ├── package.json          # Node dependencies
    └── vite.config.js        # Vite configuration
```

## Running Locally 🚀

### 1. Start the Backend

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
```

Create a virtual environment, install the dependencies, seed the database, and start the server:

**Windows (PowerShell):**
```powershell
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python seed_db.py
uvicorn main:app --port 8001
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python seed_db.py
uvicorn main:app --port 8001
```
*The API will be available at `http://localhost:8001`.*

### 2. Start the Frontend

Open a new terminal window and navigate to the `frontend` directory:

```bash
cd frontend
```

Install the dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
*The web app will be available at `http://localhost:5173`.*

## API Endpoints 🔌

- `GET /api/properties` - Fetches all properties. Accepts query parameters: `city`, `type`, and `max_budget`.
- `GET /api/properties/{id}` - Fetches detailed information for a specific property.
