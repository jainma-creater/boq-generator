# BOQ Generator - Bill of Quantities Application

A minimal full-stack web application for generating Bill of Quantities (BOQ) and cost estimations for construction projects.

## Features

✅ **Natural Language Input** - Enter project descriptions like "Build a 1000 sq ft house"  
✅ **AI-like Text Parsing** - Automatically detects area and project type (residential/commercial)  
✅ **BOQ Calculation** - Calculates materials needed (cement, steel, bricks)  
✅ **Cost Estimation** - Provides total cost breakdown  
✅ **Database Storage** - Stores all BOQ records using SQLite  
✅ **History Tracking** - View all previous BOQ calculations  
✅ **Professional UI** - Beautiful, responsive frontend with modern styling  

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: SQLite3 (no external setup required)
- **Frontend**: Plain HTML5, CSS3, Vanilla JavaScript
- **API**: RESTful HTTP endpoints

## Project Structure

```
BOQ System/
├── backend/
│   └── server.js          # Express server, database, API endpoints
├── frontend/
│   └── index.html         # Complete UI with HTML, CSS, JavaScript
├── package.json           # Dependencies configuration
├── boq.db                 # SQLite database (auto-created on first run)
└── README.md              # This file
```

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This installs:
- **express**: Web framework
- **sqlite3**: Database driver
- **cors**: Cross-Origin Resource Sharing support

### 2. Start the Backend Server

```bash
npm start
```

Or directly:
```bash
node backend/server.js
```

You should see:
```
BOQ Backend running on http://localhost:3000
```

### 3. Open the Frontend

Open your browser and navigate to:
```
file:///path/to/BOQ%20System/frontend/index.html
```

Or use a simple HTTP server in the frontend folder:
```bash
# If you have Python installed
python -m http.server 8000
```

Then open: `http://localhost:8000`

## How to Use

1. **Enter a Project Description**
   - Example: "Build a 1500 sq ft commercial building"
   - Example: "2000 sq ft residential house"
   - Example: "3000 commercial"

2. **Click "Generate BOQ"**
   - The system parses your input
   - Calculates materials needed
   - Shows cost estimation
   - Saves to database

3. **View History**
   - Click "View History" button
   - See all previous BOQ calculations
   - Records include type, area, materials, cost, and timestamp

## API Endpoints

### POST /generate-boq
**Request:**
```json
{
  "text": "Build a 1000 sq ft house"
}
```

**Response:**
```json
{
  "input": {
    "area": 1000,
    "type": "residential"
  },
  "output": {
    "cement": 400,
    "steel": 3000,
    "bricks": 8000,
    "cost": 246400
  }
}
```

### GET /boq
**Response:**
```json
[
  {
    "id": 1,
    "type": "residential",
    "area": 1000,
    "cement": 400,
    "steel": 3000,
    "bricks": 8000,
    "cost": 246400,
    "created_at": "2026-04-10 10:30:45"
  },
  ...
]
```

## Calculation Formulas

### BOQ Calculation
- **Cement** = Area × 0.4 units
- **Steel** = Area × 3 kg
- **Bricks** = Area × 8 pieces

### Cost Estimation
- **Cement Cost** = Cement units × ₹350
- **Steel Cost** = Steel kg × ₹70
- **Bricks Cost** = Bricks pieces × ₹8
- **Total Cost** = Sum of all material costs

## Text Parsing Logic

The system:
1. **Extracts Area**: Finds the first number in input (defaults to 1000 if not found)
2. **Detects Type**: 
   - If input contains "commercial" → type = "commercial"
   - Otherwise → type = "residential"

Examples:
- "Build a 2000 sq ft house" → area: 2000, type: residential
- "3500 commercial building" → area: 3500, type: commercial
- "commercial" → area: 1000 (default), type: commercial

## Database Schema

**Table: boq**

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Unique identifier |
| type | TEXT | Project type (residential/commercial) |
| area | INTEGER | Project area in sq ft |
| cement | REAL | Cement required (units) |
| steel | REAL | Steel required (kg) |
| bricks | REAL | Bricks required (pieces) |
| cost | REAL | Total estimated cost (₹) |
| created_at | DATETIME | Record creation timestamp |

## Code Quality

✅ **Clean Architecture**: Separate functions for parsing and calculation  
✅ **Error Handling**: Try-catch blocks and validation  
✅ **CORS Support**: Frontend can communicate with backend  
✅ **Responsive Design**: Works on desktop, tablet, and mobile devices  
✅ **Readable Code**: Well-organized and commented  

## Key Functions

### Backend

**parseInput(text)**
```javascript
- Extracts area (first number, defaults to 1000)
- Detects type (checks for "commercial" keyword)
- Returns { area, type }
```

**calculateBOQ(area)**
```javascript
- Calculates cement: area * 0.4
- Calculates steel: area * 3
- Calculates bricks: area * 8
- Calculates total cost
- Returns { cement, steel, bricks, cost }
```

### Frontend

**generate()**
- Sends POST request to /generate-boq
- Displays formatted result
- Shows cost estimation

**toggleHistory()**
- Fetches all records from /boq
- Displays history in readable format

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -i :3000
```

### CORS Errors
- Ensure both frontend and backend are running
- Backend should be on http://localhost:3000
- Frontend can be on file:// or http://localhost:PORT

### Database Errors
- Delete `boq.db` file and restart server to reset database
- Ensure sqlite3 is properly installed: `npm install sqlite3`

## Future Enhancements

- 🔧 Add different material rates for different regions
- 📊 Generate PDF reports for BOQ
- 🎨 Add more material types
- 📱 Mobile app version
- 🔐 User authentication & personal project storage
- 📈 Price trends and cost analysis

## License

MIT

## Contributing

Feel free to fork and submit pull requests!
