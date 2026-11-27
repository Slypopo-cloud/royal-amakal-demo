# ROYAL AMAKAL TRAVEL AND TOUR
## Invoice Generator — Local Deployment & User Manual

### 1. Application Overview
The **Royal Amakal Travel and Tour Invoice Generator** is a production-ready, standalone, browser-based desktop application designed for office staff to quickly create, preview, calculate, print, and download professional client invoices.

#### Core Capabilities:
- **100% Offline Operation:** No internet connection, server connection, or cloud database is required. Everything runs locally on the office workstation.
- **Official Branding:** Hardcoded official Royal Amakal Travel and Tour logo, contact details, and tagline:
  - **Company Name:** Royal Amakal Travel and Tour
  - **Address:** Adum, Best Point Building, Off the Harper Road, Kumasi, Ghana.
  - **Phone 1:** 0200437820
  - **Phone 2:** 0540165862
  - **Email:** Royalamakaltravels@gmail.com
  - **Tagline:** Experience travel beyond your expectation.
- **Accurate Financial Engine:** Computes subtotal, fixed and percentage discounts, and grand totals with exact Ghanaian Pesewa rounding.
- **Ghana Cedis Amount in Words:** Automatically converts total monetary figures into formal English words (e.g., *"Ghana Cedis Two Thousand Five Hundred and Fifty Pesewas Only."*).
- **Hardcoded Bank Details:** Guaranteed Absa Bank information automatically displayed on every invoice:
  - **Bank:** Absa Bank
  - **Account Name:** Royal Amakal Travel and Tour
  - **Account Number:** DEMO-ACCOUNT-0000
  - **Branch:** KPST DEMO
- **Approved Layout Standards:** Faithful reproduction of the approved Dolphin Tours-style invoice layout with official Royal Amakal green branding accents (`#1A5B2A` and `#E6AB13`).
- **Full A4 Page Filling:** Automatically balances vertical spacing so single-page invoices (1–5 items) completely fill the A4 portrait sheet without awkward empty spaces.
- **Genuine Multi-Page Pagination:** For invoices exceeding 10 items, rows split neatly across pages without cutting text or table cells, repeating the 6-column header on page 2, and keeping the grand total, bank details, and signature section together.
- **Direct PDF Download & Browser Printing:** High-resolution vector-quality PDF export and seamless print dialog integration.

---

### 2. System Requirements
- **Operating System:** Windows 10, Windows 11, or modern Windows Server.
- **Runtime Environment:** [Node.js](https://nodejs.org/) (Version 18.x, 20.x, or 22.x LTS recommended).
- **Web Browser:** Google Chrome, Microsoft Edge, Mozilla Firefox, or Brave.

---

### 3. Quick Start (1-Click Launch)
1. Navigate to the application root directory:
   ```
   D:\ROYAL AMAKAL TRAVEL AND TOUR
   ```
2. Double-click the file:
   ```
   start-app.bat
   ```
3. A command window will open, launch the local production server on `http://localhost:3000`, and immediately open your default browser.
4. Begin generating invoices!

> **Tip:** You can create a desktop shortcut to `start-app.bat` for quick one-click launching from your desktop.

---

### 4. Manual Launch Options

#### Option A: Zero-Dependency Local Server (Recommended)
From PowerShell or Command Prompt in the project folder:
```powershell
node server.js
```
The server will start on `http://localhost:3000` (or `3001` if `3000` is busy) and launch your browser.

#### Option B: Vite Production Preview
```powershell
npm run preview
```

#### Option C: Rebuilding Production Files
If code updates or assets are ever modified in the future:
```powershell
npm run build
```

---

### 5. Recommended Browser Print Settings
When printing an invoice via the **Print** button or the browser print dialog (`Ctrl + P`):
1. **Destination:** Select your physical printer or *"Save as PDF"*.
2. **Paper Size:** Select **A4** (210 mm × 297 mm).
3. **Orientation:** Select **Portrait**.
4. **Margins:** Select **None** or **Default** (the invoice CSS provides built-in print margins and borders).
5. **Options / Background Graphics:** **Check the box for "Background graphics"** (this ensures the official green header banners, borders, and colored table accents render crisply).

---

### 6. Data Privacy & Local Persistence
- **Zero External Telemetry:** No user data, customer records, or financial numbers leave the local machine.
- **Browser Local Storage:** In-progress invoice numbers and cached configurations reside exclusively in the local browser profile.
- **Important Note:** Do not clear the browser's application site data if you want the sequential invoice counter (`RA/INV-0001`, `RA/INV-0002`, etc.) to continue incrementing automatically.

---

### 7. Troubleshooting

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| **`Node.js is not recognized...`** | Node.js is not installed or not in PATH | Download and install Node.js LTS from [nodejs.org](https://nodejs.org/). Restart the command prompt or computer after installing. |
| **Port 3000 is already in use** | Another app is using port 3000 | `server.js` automatically detects this and shifts to port 3001, 3002, etc. automatically. |
| **Logo or graphics missing when printing** | Background graphics unchecked | In the browser print dialog, click "More settings" and check **"Background graphics"**. |
| **Changes to code not showing** | Running outdated `dist/` build | Run `npm run build` in the terminal to recompile the latest code into the `dist/` directory. |

---

*Royal Amakal Travel and Tour — Office Operations & Deployment Package*
