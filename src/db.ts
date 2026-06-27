import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url"; // 🚀 Add this standard utility

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, "../database.sqlite");
export const db = new sqlite3.Database(dbPath);

export const initDatabase = () => {
  db.serialize(() => {
    // Create unified smart devices table
    db.run(`
      CREATE TABLE IF NOT EXISTS devices (
        smartDeviceId TEXT PRIMARY KEY,
        smartDeviceType TEXT,
        ecInstanceId TEXT,
        status TEXT DEFAULT 'Off',
        reading REAL DEFAULT 0.0
      )
    `);

    // Ensure new schedule columns exist (safe migration)
    db.all("PRAGMA table_info(devices)", (err, cols: any[]) => {
      if (err) return;
      const names = (cols || []).map(c => c.name);
      const addIfMissing = (colDef: string) => {
        const m = colDef.match(/(\w+)\s+/);
        if (!m) return;
        const name = m[1];
        if (!names.includes(name)) {
          db.run(`ALTER TABLE devices ADD COLUMN ${colDef}`);
        }
      };

      addIfMissing("actualStart TEXT");
      addIfMissing("actualEnd TEXT");
      addIfMissing("scheduleVariance REAL");
    });

    // Pre-populate the table with initial telemetry states if it's currently empty
    db.get("SELECT COUNT(*) as count FROM devices", (err, row: any) => {
      if (row && row.count === 0) {
        console.log("📡 Empty database detected. Seeding initial house layout...");
        
        // This seeds the database with the initial devices from your smart house
// Inside your src/db.ts file, replace the old initialDevices array:

// Inside your backend src/db.ts file, replace the initialDevices array with this complete set:

        // Build initial seed set: keep the original smart-home fixtures, plus the column/slab assets
        const initialDevices = [

          // Column and Slab assets imported from frontend CSV (smartDeviceId = AssetID)
          { id: "SLB-G-001", type: "Slab", ec: "0x20000000197", status: "Unknown", reading: 0 },
          { id: "SLB-2F-001", type: "Slab", ec: "0x200000001d2", status: "Unknown", reading: 0 },
          { id: "SLB-3F-001", type: "Slab", ec: "0x2000000020d", status: "Unknown", reading: 0 },
          { id: "COL-G-001", type: "Column", ec: "0x2000000007c", status: "Unknown", reading: 0 },
          { id: "COL-G-002", type: "Column", ec: "0x2000000007d", status: "Unknown", reading: 0 },
          { id: "COL-G-003", type: "Column", ec: "0x2000000007e", status: "Unknown", reading: 0 },
          { id: "COL-G-004", type: "Column", ec: "0x2000000007f", status: "Unknown", reading: 0 },
          { id: "COL-G-005", type: "Column", ec: "0x20000000080", status: "Unknown", reading: 0 },
          { id: "COL-G-006", type: "Column", ec: "0x20000000081", status: "Unknown", reading: 0 },
          { id: "COL-G-007", type: "Column", ec: "0x20000000082", status: "Unknown", reading: 0 },
          { id: "COL-G-008", type: "Column", ec: "0x20000000083", status: "Unknown", reading: 0 },
          { id: "COL-G-009", type: "Column", ec: "0x200000000a2", status: "Unknown", reading: 0 },
          { id: "COL-G-010", type: "Column", ec: "0x200000000a3", status: "Unknown", reading: 0 },
          { id: "COL-G-011", type: "Column", ec: "0x200000000a4", status: "Unknown", reading: 0 },
          { id: "COL-G-012", type: "Column", ec: "0x200000000a5", status: "Unknown", reading: 0 },
          { id: "COL-G-013", type: "Column", ec: "0x200000000a6", status: "Unknown", reading: 0 },
          { id: "COL-G-014", type: "Column", ec: "0x200000000a7", status: "Unknown", reading: 0 },
          { id: "COL-G-015", type: "Column", ec: "0x200000000a8", status: "Unknown", reading: 0 },
          { id: "COL-G-016", type: "Column", ec: "0x200000000a9", status: "Unknown", reading: 0 },
          { id: "COL-G-017", type: "Column", ec: "0x200000000aa", status: "Unknown", reading: 0 },
          { id: "COL-G-018", type: "Column", ec: "0x200000000ab", status: "Unknown", reading: 0 },
          { id: "COL-G-019", type: "Column", ec: "0x200000000ac", status: "Unknown", reading: 0 },
          { id: "COL-G-020", type: "Column", ec: "0x200000000ad", status: "Unknown", reading: 0 },
          { id: "COL-G-021", type: "Column", ec: "0x200000000ae", status: "Unknown", reading: 0 },
          { id: "COL-G-022", type: "Column", ec: "0x200000000af", status: "Unknown", reading: 0 },
          { id: "COL-G-023", type: "Column", ec: "0x200000000b0", status: "Unknown", reading: 0 },
          { id: "COL-G-024", type: "Column", ec: "0x200000000b1", status: "Unknown", reading: 0 },
          { id: "COL-G-025", type: "Column", ec: "0x200000000b2", status: "Unknown", reading: 0 },
          { id: "COL-G-026", type: "Column", ec: "0x200000000b3", status: "Unknown", reading: 0 },
          { id: "COL-G-027", type: "Column", ec: "0x200000000b4", status: "Unknown", reading: 0 },
          { id: "COL-G-028", type: "Column", ec: "0x200000000b5", status: "Unknown", reading: 0 },
          { id: "COL-G-029", type: "Column", ec: "0x200000000b6", status: "Unknown", reading: 0 },
          { id: "COL-G-030", type: "Column", ec: "0x200000000b7", status: "Unknown", reading: 0 },
          { id: "COL-G-031", type: "Column", ec: "0x200000000b8", status: "Unknown", reading: 0 },
          { id: "COL-G-032", type: "Column", ec: "0x200000000b9", status: "Unknown", reading: 0 },
          { id: "COL-G-033", type: "Column", ec: "0x200000000ba", status: "Unknown", reading: 0 },
          { id: "COL-G-034", type: "Column", ec: "0x200000000bb", status: "Unknown", reading: 0 },
          { id: "COL-G-035", type: "Column", ec: "0x200000000bc", status: "Unknown", reading: 0 },
          { id: "COL-G-036", type: "Column", ec: "0x20000000178", status: "Unknown", reading: 0 },
          { id: "COL-2F-001", type: "Column", ec: "0x200000000db", status: "Unknown", reading: 0 },
          { id: "COL-2F-002", type: "Column", ec: "0x200000000dc", status: "Unknown", reading: 0 },
          { id: "COL-2F-003", type: "Column", ec: "0x200000000dd", status: "Unknown", reading: 0 },
          { id: "COL-2F-004", type: "Column", ec: "0x200000000de", status: "Unknown", reading: 0 },
          { id: "COL-2F-005", type: "Column", ec: "0x200000000df", status: "Unknown", reading: 0 },
          { id: "COL-2F-006", type: "Column", ec: "0x200000000e0", status: "Unknown", reading: 0 },
          { id: "COL-2F-007", type: "Column", ec: "0x200000000e1", status: "Unknown", reading: 0 },
          { id: "COL-2F-008", type: "Column", ec: "0x200000000e2", status: "Unknown", reading: 0 },
          { id: "COL-2F-009", type: "Column", ec: "0x200000000e3", status: "Unknown", reading: 0 },
          { id: "COL-2F-010", type: "Column", ec: "0x200000000e4", status: "Unknown", reading: 0 },
          { id: "COL-2F-011", type: "Column", ec: "0x200000000e5", status: "Unknown", reading: 0 },
          { id: "COL-2F-012", type: "Column", ec: "0x200000000e6", status: "Unknown", reading: 0 },
          { id: "COL-2F-013", type: "Column", ec: "0x200000000e7", status: "Unknown", reading: 0 },
          { id: "COL-2F-014", type: "Column", ec: "0x200000000e8", status: "Unknown", reading: 0 },
          { id: "COL-2F-015", type: "Column", ec: "0x200000000e9", status: "Unknown", reading: 0 },
          { id: "COL-2F-016", type: "Column", ec: "0x200000000ea", status: "Unknown", reading: 0 },
          { id: "COL-2F-017", type: "Column", ec: "0x200000000eb", status: "Unknown", reading: 0 },
          { id: "COL-2F-018", type: "Column", ec: "0x200000000ec", status: "Unknown", reading: 0 },
          { id: "COL-2F-019", type: "Column", ec: "0x200000000ed", status: "Unknown", reading: 0 },
          { id: "COL-2F-020", type: "Column", ec: "0x200000000ee", status: "Unknown", reading: 0 },
          { id: "COL-2F-021", type: "Column", ec: "0x200000000ef", status: "Unknown", reading: 0 },
          { id: "COL-2F-022", type: "Column", ec: "0x200000000f0", status: "Unknown", reading: 0 },
          { id: "COL-2F-023", type: "Column", ec: "0x200000000f1", status: "Unknown", reading: 0 },
          { id: "COL-2F-024", type: "Column", ec: "0x200000000f2", status: "Unknown", reading: 0 },
          { id: "COL-2F-025", type: "Column", ec: "0x200000000f3", status: "Unknown", reading: 0 },
          { id: "COL-2F-026", type: "Column", ec: "0x200000000f4", status: "Unknown", reading: 0 },
          { id: "COL-2F-027", type: "Column", ec: "0x200000000f5", status: "Unknown", reading: 0 },
          { id: "COL-2F-028", type: "Column", ec: "0x200000000f6", status: "Unknown", reading: 0 },
          { id: "COL-2F-029", type: "Column", ec: "0x200000000f7", status: "Unknown", reading: 0 },
          { id: "COL-2F-030", type: "Column", ec: "0x200000000f8", status: "Unknown", reading: 0 },
          { id: "COL-2F-031", type: "Column", ec: "0x20000000117", status: "Unknown", reading: 0 },
          { id: "COL-2F-032", type: "Column", ec: "0x20000000118", status: "Unknown", reading: 0 },
          { id: "COL-2F-033", type: "Column", ec: "0x20000000119", status: "Unknown", reading: 0 },
          { id: "COL-2F-034", type: "Column", ec: "0x2000000011a", status: "Unknown", reading: 0 },
          { id: "COL-2F-035", type: "Column", ec: "0x2000000011b", status: "Unknown", reading: 0 },
          { id: "COL-2F-036", type: "Column", ec: "0x2000000011c", status: "Unknown", reading: 0 },
          { id: "COL-3F-001", type: "Column", ec: "0x2000000013b", status: "Unknown", reading: 0 },
          { id: "COL-3F-002", type: "Column", ec: "0x2000000013c", status: "Unknown", reading: 0 },
          { id: "COL-3F-003", type: "Column", ec: "0x2000000013d", status: "Unknown", reading: 0 },
          { id: "COL-3F-004", type: "Column", ec: "0x2000000013e", status: "Unknown", reading: 0 },
          { id: "COL-3F-005", type: "Column", ec: "0x2000000013f", status: "Unknown", reading: 0 },
          { id: "COL-3F-006", type: "Column", ec: "0x20000000140", status: "Unknown", reading: 0 },
          { id: "COL-3F-007", type: "Column", ec: "0x20000000141", status: "Unknown", reading: 0 },
          { id: "COL-3F-008", type: "Column", ec: "0x20000000142", status: "Unknown", reading: 0 },
          { id: "COL-3F-009", type: "Column", ec: "0x20000000143", status: "Unknown", reading: 0 },
          { id: "COL-3F-010", type: "Column", ec: "0x20000000144", status: "Unknown", reading: 0 },
          { id: "COL-3F-011", type: "Column", ec: "0x20000000145", status: "Unknown", reading: 0 },
          { id: "COL-3F-012", type: "Column", ec: "0x20000000146", status: "Unknown", reading: 0 },
          { id: "COL-3F-013", type: "Column", ec: "0x20000000147", status: "Unknown", reading: 0 },
          { id: "COL-3F-014", type: "Column", ec: "0x20000000148", status: "Unknown", reading: 0 },
          { id: "COL-3F-015", type: "Column", ec: "0x20000000149", status: "Unknown", reading: 0 },
          { id: "COL-3F-016", type: "Column", ec: "0x2000000014a", status: "Unknown", reading: 0 },
          { id: "COL-3F-017", type: "Column", ec: "0x2000000014b", status: "Unknown", reading: 0 },
          { id: "COL-3F-018", type: "Column", ec: "0x2000000014c", status: "Unknown", reading: 0 },
          { id: "COL-3F-019", type: "Column", ec: "0x2000000014d", status: "Unknown", reading: 0 },
          { id: "COL-3F-020", type: "Column", ec: "0x2000000014e", status: "Unknown", reading: 0 },
          { id: "COL-3F-021", type: "Column", ec: "0x2000000014f", status: "Unknown", reading: 0 },
          { id: "COL-3F-022", type: "Column", ec: "0x20000000150", status: "Unknown", reading: 0 },
          { id: "COL-3F-023", type: "Column", ec: "0x20000000151", status: "Unknown", reading: 0 },
          { id: "COL-3F-024", type: "Column", ec: "0x20000000152", status: "Unknown", reading: 0 },
          { id: "COL-3F-025", type: "Column", ec: "0x20000000153", status: "Unknown", reading: 0 },
          { id: "COL-3F-026", type: "Column", ec: "0x20000000154", status: "Unknown", reading: 0 },
          { id: "COL-3F-027", type: "Column", ec: "0x20000000155", status: "Unknown", reading: 0 },
          { id: "COL-3F-028", type: "Column", ec: "0x20000000156", status: "Unknown", reading: 0 },
          { id: "COL-3F-029", type: "Column", ec: "0x20000000157", status: "Unknown", reading: 0 },
          { id: "COL-3F-030", type: "Column", ec: "0x20000000176", status: "Unknown", reading: 0 },
          { id: "COL-3F-031", type: "Column", ec: "0x20000000177", status: "Unknown", reading: 0 }
        ];

        const stmt = db.prepare("INSERT INTO devices (smartDeviceId, smartDeviceType, ecInstanceId, status, reading) VALUES (?, ?, ?, ?, ?)");
        initialDevices.forEach(d => stmt.run(d.id, d.type, d.ec, d.status, d.reading));
        stmt.finalize();
        console.log("✅ Seeding complete.");
      }
    });
  });
};