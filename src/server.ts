import express from "express";
import cors from "cors";
import { db, initDatabase } from "./db.js";

const app = express();
//const PORT = 5000;
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize database storage pipelines
initDatabase();

// Endpoint 1: Fetch all live device rows
app.get("/devices", (req, res) => {
  db.all("SELECT * FROM devices", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const legacyLookup: Record<string, any> = {};

    rows.forEach((row: any) => {
      // Force everything to lowercase for an exact, foolproof string match
      const id = String(row.smartDeviceId).trim().toLowerCase();
      const type = String(row.smartDeviceType).trim().toLowerCase();
      const isTrueStatus = row.status === "On" || row.status === "Locked" || row.status === "Open";

      // 🎯 CASE-INSENSITIVE SWITCH MATCHING
      if (type === "light") {
        legacyLookup[id] = {
          "Is On": isTrueStatus
        };
      } 
      else if (type === "tv") {
        legacyLookup[id] = {
          "Is On": isTrueStatus,
          "Current Channel": row.reading
        };
      } 
      else if (type === "thermostat") {
        legacyLookup[id] = {
          "Temperature": row.reading
        };
      } 
      else if (type === "oven") {
        legacyLookup[id] = {
          "Temperature": row.reading,
          "Time Remaining": isTrueStatus ? 60 : 0
        };
      }
      else if (type === "speaker") {
        legacyLookup[id] = {
          "Notifications": row.reading,
          "Song Playing": isTrueStatus
        };
      }
      else if (type === "lock") {
        legacyLookup[id] = {
          "Is Locked": isTrueStatus
        };
      }
      else if (type === "bed") {
        legacyLookup[id] = {
          "Hours Slept": row.reading
        };
      }
      else if (type === "garage") {
        legacyLookup[id] = {
          "Is Open": isTrueStatus
        };
      }
      else {
        // Universal fallback for any remaining items (washer, dishwasher, jacuzzi)
        legacyLookup[id] = {
          "Is On": isTrueStatus,
          "Temperature": row.reading,
          "Time Remaining": row.reading
        };
      }
    });

    // Send the flat legacyLookup payload directly to match blob.json structure
    res.json(legacyLookup);
  });
});

// Endpoint: raw device rows including schedule fields (used by frontend to merge persisted schedules)
app.get("/devices/full", (req, res) => {
  db.all("SELECT * FROM devices", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Endpoint 2: Mutate status or readings safely from user interaction
// 🔄 UPDATE YOUR POST ROUTE TO THIS:
app.post("/devices/:id/status", (req, res) => {
  const { id } = req.params;
  let { status, reading } = req.body;

  // 🛡️ SANITIZATION LAYER: Ensure status maps cleanly to 'On' or 'Off' strings
  if (status !== undefined) {
    if (status === true || String(status).trim().toLowerCase() === "on") {
      status = "On";
    } else {
      status = "Off";
    }
  }

  db.run(
    `UPDATE devices SET status = COALESCE(?, status), reading = COALESCE(?, reading) WHERE smartDeviceId = ?`,
    [status, reading, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "Device asset target not found." });
      }
      res.json({ success: true, updatedId: id });
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Digital Twin Backend actively running on http://localhost:${PORT}`);
});

// Endpoint: persist schedule fields (actualStart, actualEnd, scheduleVariance)
app.post("/devices/:id/schedule", (req, res) => {
  const { id } = req.params;
  let { actualStart, actualEnd, scheduleVariance } = req.body;

  db.run(
    `UPDATE devices SET actualStart = COALESCE(?, actualStart), actualEnd = COALESCE(?, actualEnd), scheduleVariance = COALESCE(?, scheduleVariance) WHERE smartDeviceId = ?`,
    [actualStart, actualEnd, scheduleVariance, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: "Device asset not found." });
      res.json({ success: true, updatedId: id });
    }
  );
});