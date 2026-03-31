# ManuClone Project Setup

This project consists of a React frontend and a FastAPI backend. Below are the complete instructions on how to set up, clean, and run both parts of the application.

## 1. Backend (Python / FastAPI)

The backend API is built using Python, FastAPI, and MongoDB.

### Prerequisites
- Python 3.8+
- A running MongoDB instance (local or remote)

### Cleaning the Backend
To clean out previous Python virtual environments or compile caches:
- Delete the `.venv` or `venv` directory if it exists.
- Delete any `__pycache__` directories.

### Setup & Installation
It is highly recommended to use a virtual environment before installing dependencies.

1. **Navigate to the backend directory:**
   ```powershell
   cd backend
   ```

2. **Create a virtual environment:**
   ```powershell
   python -m venv .venv
   ```

3. **Activate the virtual environment:**
   - On **Windows**:
     ```powershell
     .venv\Scripts\activate
     ```
   - On **macOS/Linux**:
     ```bash
     source .venv/bin/activate
     ```

4. **Install the dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

5. **Set up Environment Variables:**
   Create a `.env` file inside the `backend` directory with the following variables:
   ```env
   MONGO_URL=mongodb://localhost:27017 # Or your actual MongoDB URI
   DB_NAME=your_database_name
   CORS_ORIGINS=http://localhost:3000  # Optional: Comma separated origins if different
   ```

### Running the Backend Server
Make sure your virtual environment is still activated:

```powershell
cd backend
uvicorn server:app --reload
```
The API will start at `http://127.0.0.1:8000`. You can visit the interactive API documentation at `http://127.0.0.1:8000/docs`.

---

## 2. Frontend (React App)

The frontend is a React application built with `yarn` as the package manager.

### Prerequisites
- Node.js (v18+)
- Yarn

### Cleaning the Frontend
To do a fresh setup, you might want to clear old dependencies and local builds:
- Delete the `node_modules` folder.
- Delete the `build` or `dist` folder.

You can remove them manually or by running:
```powershell
# In the frontend directory
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force build
```

### Setup & Installation
1. **Navigate to the frontend directory:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   yarn install
   ```

### Running the Frontend Server
To run the app in development mode:

```powershell
cd frontend
yarn start
```
This will start the React server and automatically open the application in your default browser at `http://localhost:3000`.
