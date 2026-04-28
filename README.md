# PacketLens

A beginner-friendly network intrusion detection system that lets you monitor live network traffic, spot threats, and inspect individual packets — all in a Wireshark-style dark UI built in the browser.

![PacketLens Monitor View](https://via.placeholder.com/800x400?text=PacketLens+Screenshot)

## Features

- **Live packet capture** via Wireshark/tshark (requires installation + sudo)
- **Demo mode** with realistic mock traffic — works out of the box, no setup needed
- **Real-time threat detection:** port scan detection, flood detection, suspicious port alerts
- **Packet inspector:** layer-by-layer breakdown (Ethernet → IP → TCP/UDP → DNS/HTTP) with hex dump
- **Filter bar:** search by IP/protocol/info, filter by protocol or threat level
- **Analytics dashboard:** protocol distribution, threat breakdown, traffic volume over time
- **Security alerts panel:** live alerts with severity levels, deduped with cooldowns

## Quick Start

```bash
npm install
npm run start
```

Then open **http://localhost:5173** in your browser.

This runs in **demo mode** — a mock packet stream starts automatically so you can explore the UI without needing Wireshark installed.

## Live Packet Capture (optional)

For real network traffic you need [Wireshark](https://www.wireshark.org/download.html) installed, then run the backend with sudo:

```bash
sudo node server.js   # terminal 1 — live capture backend
npm run dev           # terminal 2 — frontend
```

The status indicator in the top-left will switch from **DEMO** (amber) to **LIVE** (green) once real packets start flowing.

> **macOS note:** The server tries `pktap,all`, then `en0`, `en1`, `en2`, `lo0` in order. If capture fails without sudo you'll fall back to demo mode automatically.

## Using the App

### Monitor Tab

This is the main view. It opens automatically on launch.

**Reading the packet table:**

| Column | What it means |
|---|---|
| # | Row number (newest packets appear at the top) |
| Time | Timestamp with milliseconds |
| Source | IP address and port of the sender |
| Destination | IP address and port of the receiver |
| Protocol | TCP, UDP, HTTP, HTTPS, DNS, ICMP, ARP, QUIC |
| Length | Frame size in bytes |
| Threat | safe / low / medium / high / critical |

A colored bar on the left edge of a row indicates its threat level at a glance.

**Inspecting a packet:**
Click any row to open the **Packet Inspector** panel on the right. It shows every parsed protocol layer — Ethernet MAC addresses, IP header fields (TTL, checksum, version), TCP/UDP ports and flags, DNS queries, HTTP methods, a threat assessment, and a hex dump of the raw frame bytes.

**Filtering traffic:**
- **Search box** — type any IP address, protocol name, or info string
- **Protocol dropdown** — narrow to TCP, UDP, HTTP, HTTPS, DNS, ICMP, or ARP
- **Threat dropdown** — show only packets at a specific threat level (e.g. "high" or "critical")
- **Clear button** — appears when any filter is active; resets everything

**Security Alerts:**
The alerts strip at the top of the Monitor view shows real-time detections. Each alert has a severity icon, rule name, source IP, and timestamp. Click **Dismiss all** to clear, or **✕** to dismiss individually. The **Alerts** button in the header shows a count badge and toggles the panel.

### Analytics Tab

Click **Analytics** in the tab bar to switch to the dashboard view.

- **Total Packets / Threats Detected / Avg Packet Size / Network Status** — four summary cards that update in real time
- **Protocol Distribution** — donut chart showing the breakdown of traffic by protocol
- **Threat Level Distribution** — bar chart of packet counts per threat tier
- **Traffic Volume** — area chart showing packets-per-interval over the last ~75 seconds

### Status Indicators

| Indicator | Meaning |
|---|---|
| Green pulsing dot — **LIVE** | tshark is capturing real traffic |
| Amber pulsing dot — **DEMO** | Running on mock data |
| Grey dot — **OFFLINE** | WebSocket disconnected (auto-reconnects every 3s) |

## Threat Detection Rules

The backend (`server.js`) classifies each packet in real time:

| Rule | Trigger | Threat Level |
|---|---|---|
| `SUSPICIOUS_PORT` | Destination port is a known C2/backdoor port (4444, 1337, 31337, etc.) | Critical |
| `PORT_SCAN` | Same source IP contacts ≥ 6 distinct ports within 5 seconds | High |
| `FLOOD_DETECT` | Same source IP sends ≥ 40 packets within 1 second | High |
| Large unencrypted frame | Packet > 1400 bytes and not TLS/QUIC/HTTP | Medium |
| ICMP traffic | Any ICMP packet | Low |
| Uncommon privileged port | Destination port < 1024 and not a standard service port | Low |

## Project Structure

```
├── server.js                  # Node.js WebSocket backend — tshark integration + threat engine
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       ├── PrototypeViewer.tsx      # Root component + WebSocket state
│   │       ├── AlertsPanel.tsx          # Real-time alerts strip
│   │       ├── NetworkTrafficTable.tsx  # Packet table
│   │       ├── PacketDetails.tsx        # Layer inspector + hex dump
│   │       ├── FilterBar.tsx            # Search + filter controls
│   │       ├── StatsDashboard.tsx       # Analytics charts (Recharts)
│   │       ├── AlternativeDesign1/2/3   # Rejected design alternatives (HCI assignment)
│   │       └── DesignDocumentation.tsx  # Design rationale
│   └── styles/
│       └── hd.css                       # Full design system / theme
├── package.json
└── vite.config.ts
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start frontend only (Vite, port 5173) |
| `npm run server` | Start backend only (WebSocket, port 3001) |
| `npm run start` | Start both concurrently |
| `npm run build` | Production build to `dist/` |
