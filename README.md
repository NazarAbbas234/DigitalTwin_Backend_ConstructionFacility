## ⚙️  Backend Repository `README.md`

```markdown
# Smart House Digital Twin - Telemetry API Engine 🔌🎛️

The core data orchestration engine for the Smart House Digital Twin network. This repository houses an asynchronous **Express.js** REST API built with **TypeScript** that serves as the centralized telemetry data pipeline, seeding, tracking, and serving live IoT device records to the 3D client application.

## 🚀 Active Cloud Service endpoint
* **Production API:** `https://smart-house-backend-1.onrender.com/devices`
* **Infrastructure Cloud Host:** Render (Linux Container Environment)

---

## 🛠️ System Architecture & Tech Stack
* **Runtime Environment:** Node.js
* **Backend Framework:** Express.js 
* **Language:** TypeScript 
* **Database Layer:** SQLite (Structured relational telemetry ledger)
* **Middleware:** CORS (Cross-Origin Resource Sharing security enforcement)

---

## ⚙️ Core Engineering Highlights

### 1. Automated Data Pipeline Seeding
Implemented a self-initializing database pipeline inside the server initialization lifecycle. If a target SQLite database volume does not exist or lacks matching schemas, the system dynamically spins up structured device tables and injects standardized operational metrics.

### 2. Cross-Platform Container Compilation
Solved critical cloud deployment system conflicts regarding native database binaries. Configured localized scripts and automated build hooks to successfully compile hardware-level storage libraries against dynamic glibc versions inside isolated cloud Linux containers.

### 3. Strict CORS Middleware Policy
Secured communications by introducing custom Cross-Origin Resource Sharing (CORS) rules. This limits database queries and access paths specifically to trusted decoupled client interfaces while dropping malicious cross-domain requests.

---

## 🛠️ Local Development Setup

1. Clone the repository:
2. Install dependencies:
3. Compile and run the server in development mode:
4. Verify API endpoints:
