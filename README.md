# Campus Help Desk

CS-117 · Computer Lab A · Fictional demonstration

## Run locally

From this folder, start Python 3 with the following command.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/ and press Ctrl+C in the terminal to stop the server. Choose **Use example** to fill in a fictional printer report, then **Copy report** or **Open email draft**. The pixel monitor changes with the selected issue type. The draft uses a fictional address. The page stores no tickets.

Run `python backup_estimator.py` in another terminal. Enter 2, 250, 500, 1 and 100 on separate lines. Expect 750 MB, 60 seconds and 274 MB free. The estimate assumes constant speed and ignores overhead. The feature branch warns when less than 10% of the initial free space remains.

## Inspect the inventory

Open `devices.db` in DB Browser for SQLite. In Execute SQL, open `queries.sql` and run each statement separately. Compare the results with [the lab report](report.md). The original and cleaned CSV files are included for comparison.

## Demonstrate the network requests

Open Developer Tools, choose Network, disable caching and reload. In the Console, run `fetch('/missing-guide.pdf')` to deliberately request a nonexistent file. Check the Status column in Network.

## If a second computer cannot connect

1. Verify both computers are on the same permitted network and can communicate.
2. Find the host's LAN address with `ipconfig`. On the second computer, localhost points back to that computer. Use the host's LAN IP and port 8000.
3. The default command above accepts local connections only. For an approved LAN test, copy only index.html, style.css and report.js to a separate folder. From there run `python -m http.server 8000 --bind HOST_IP` with the actual host IP. Check the firewall rule for that port.
4. Check Network. A timeout suggests a connectivity or filtering issue. A refusal suggests no listener. A 404 means check the file path. A 200 means the resource loaded successfully.
