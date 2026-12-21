# Campus Help Desk

CS-117 · Computer Lab A · Fictional demonstration

## Run locally

From this folder, start Python 3 with the following command.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/ and press Ctrl+C in the terminal to stop the server. Choose **Report an issue**, **Use example**, then **Save demo ticket**. Under **My tickets**, copy a report, prepare an email draft or delete a saved ticket. The page uses local browser storage on this origin. It never sends a ticket to a server. Use fictional data only.

**Devices** reads the six records in `devices_clean.csv` over HTTP. Filter by status or search for a device, then select a row to fill in the report. **Backup** accepts comma-separated file sizes and mirrors the Python calculations.

Run `python backup_estimator.py` in another terminal. Enter 2, 250, 500, 1 and 100 on separate lines. Expect 750 MB, 60 seconds and 274 MB free. The estimate assumes constant speed and ignores overhead. Both estimators warn when less than 10% of the initial free space remains.

## Inspect the inventory

Open `devices.db` in DB Browser for SQLite. In Execute SQL, open `queries.sql` and run each statement separately. Compare the results with [the lab report](report.md). The original and cleaned CSV files are included for comparison.

## Demonstrate the network requests

Open Developer Tools, choose Network, disable caching and reload. In the Console, run `fetch('/missing-guide.pdf')` to deliberately request a nonexistent file. Check the Status column in Network.

## If a second computer cannot connect

1. Verify both computers are on the same permitted network and can communicate.
2. Find the host's LAN address with `ipconfig`. On the second computer, localhost points back to that computer. Use the host's LAN IP and port 8000.
3. The default command above accepts local connections only. For an approved LAN test, copy only index.html, style.css, portal.js, workstation.svg and the fictional devices_clean.csv to a separate folder. From there run `python -m http.server 8000 --bind HOST_IP` with the actual host IP. Check the firewall rule for that port.
4. Check Network. A timeout suggests a connectivity or filtering issue. A refusal suggests no listener. A 404 means check the file path. A 200 means the resource loaded successfully.
