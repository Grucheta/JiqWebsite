# Deploying JIQ on Your Local Network

This guide explains how to make the website accessible to any device on your home Wi-Fi (e.g. your wife's MacBook).

---

## How It Works

By default, `next dev` only listens on `localhost` (127.0.0.1), which means only your own computer can access it. To allow other devices on the same network to connect, we need two things:

1. **Bind the server to all network interfaces** (`0.0.0.0`)
2. **Allow traffic through the Windows Firewall** on the chosen port

---

## Step 1 — Find Your Local IP Address

Open a terminal and run:

```bash
ipconfig
```

Look for `IPv4 Address` under your active Wi-Fi or Ethernet adapter. It will look like `192.168.x.x` (e.g. `192.168.1.149`).

---

## Step 2 — Start the Dev Server on All Interfaces

Instead of the normal `npm run dev`, run:

```bash
npx next dev -H 0.0.0.0 -p 3000
```

| Flag | Meaning |
|------|---------|
| `-H 0.0.0.0` | Listen on **all** network interfaces, not just localhost |
| `-p 3000` | Use port 3000 (you can change this) |

The terminal will show:

```
- Local:    http://localhost:3000
- Network:  http://0.0.0.0:3000
```

---

## Step 3 — Open the Windows Firewall

Windows blocks incoming connections by default. You need to allow port 3000.

### Option A — PowerShell (as Administrator)

```powershell
New-NetFirewallRule -DisplayName "Node.js Dev Server" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

### Option B — Command Prompt (as Administrator)

```cmd
netsh advfirewall firewall add rule name="Node.js Dev Server" dir=in action=allow protocol=TCP localport=3000
```

> **Important:** You must run the terminal **as Administrator** (right-click → "Run as administrator").

---

## Step 4 — Open the Site from Another Device

On your wife's MacBook (or any device on the same Wi-Fi), open a browser and go to:

```
http://192.168.1.149:3000
```

Replace `192.168.1.149` with your actual IP from Step 1.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Page doesn't load on MacBook | Check both devices are on the same Wi-Fi network |
| Connection refused | Make sure the firewall rule was created (Step 3) |
| IP address changed | Your router may assign a new IP after reboot — re-run `ipconfig` to check |
| Port already in use | Change `-p 3000` to another port (e.g. `-p 3001`) and update the firewall rule accordingly |

---

## Cleanup — Remove the Firewall Rule Later

If you want to remove the firewall rule when you're done:

### PowerShell (Admin)

```powershell
Remove-NetFirewallRule -DisplayName "Node.js Dev Server"
```

### Command Prompt (Admin)

```cmd
netsh advfirewall firewall delete rule name="Node.js Dev Server"
```
