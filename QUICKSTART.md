# Quick Start Guide

## Get Running in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```
You should see: `BOQ Backend running on http://localhost:3000`

### Step 3: Open Frontend
Open in browser:
```
file:///path/to/BOQ%20System/frontend/index.html
```

Or start an HTTP server:
```bash
# Open another terminal in the frontend folder
python -m http.server 8000
```
Then visit: `http://localhost:8000/index.html`

## Try It Out

**Examples to test:**
- "Build a 1000 sq ft house"
- "2500 commercial building"
- "1500 residential"
- Just "commercial" (uses 1000 sq ft default)

## What Happens

1. Backend parses your input (extracts area, detects type)
2. Calculates materials: cement, steel, bricks
3. Calculates total cost
4. Saves to SQLite database
5. Frontend displays results beautifully

## Key Files

- `backend/server.js` - Express API + Database
- `frontend/index.html` - Complete UI with CSS + JavaScript
- `package.json` - Dependencies (express, sqlite3, cors)

## Troubleshooting

**Can't connect to backend?**
- Check if `node server.js` is running on port 3000
- Check browser console for CORS errors
- Open http://localhost:3000/boq in browser to test

**Port 3000 in use?**
```bash
# Find and kill process on port 3000
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>
```

**Reset database?**
```bash
# Delete the database file
rm boq.db
# Restart server
npm start
```

Done! Now you have a fully working BOQ generator application 🎉
