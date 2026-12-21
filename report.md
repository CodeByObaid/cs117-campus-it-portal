# CS-117 · Campus Computer Lab Help Desk

## 1. Design

I adapted a split layout from Google Stitch. On wide screens, the lab illustration sits beside the form. On phones, it moves above the form. Four visible categories make the issue type easy to select. Students can load the printer example, edit it, then copy the report or open an email draft. The front desk offers a fallback if email is unavailable. A static page needs no login, and a separate stylesheet keeps the instructions easy to edit.

## 2. Browser evidence

During the initial page test, Chrome received **200 OK** for the page and stylesheet at http://localhost:8000/.

![Network panel showing two successful requests](evidence/200.png)

I deliberately requested `/missing-guide.pdf`. **404 Not Found** means the server received the request and replied that the file was missing. A server that was down could not have sent this response.

![Network panel showing the missing file](evidence/404.png)

## 3. Device records

I trimmed the spaces around D202's type and standardized case to Desktop and Active. D204 became Laptop. Both D203 rows described the same Lab A printer. I used the complete row's Repair status for the missing value and kept one Printer record. The SQLite primary key prevents repeated IDs. Seven source rows became six devices.

| Staff question | SQLite result |
|---|---|
| What needs repair? | D203 printer (Lab A), D206 desktop (Bilal) |
| How many per status? | Active 3, Repair 2, Spare 1 |
| What is available as a spare? | D205 router (Store) |

## 4. Backup estimator tests

Each test uses 1 GB (1024 MB) of available space. Seconds equal total MB × 8 divided by Mbps. The warning gives staff time to make room for future files.

| Files in MB | Mbps | Prediction | Observed |
|---|---:|---|---|
| 250 + 500 | 100 | Fits in 60 s | 750 MB, 60 s, 274 MB left |
| 0 then 100 | 20 | Reject zero and retry | Prompt repeated, 100 MB, 40 s |
| 960 | 80 | Fits with warning | 96 s, 64 MB left, warning |
| 1200 | 80 | Too large by 176 MB | 120 s estimated, short by 176 MB |

## 5. Cloud and virtual machine plan

Keep the working SQLite database on the staff computer for offline use. After closing it, save a dated backup to an approved university drive such as Google Drive (SaaS). GitHub (SaaS) is for fictional project files. Try Linux tools in a local VM with a snapshot and no shared folders. A local VM requires no hosted service.

**Offline sharing exercise.** No approved viewer was identified. To demonstrate, upload devices_clean.csv, keep general access restricted, add one approved account as Viewer and confirm it cannot edit. Remove that account and verify the file no longer opens for it. No live access was granted.

| Risk | Mitigation |
|---|---|
| Accidental public access | Restrict sharing to named viewers. |
| Corruption copied to the cloud | Keep dated versions and test a restore. |
| Linux experiment breaks the VM | Restore the pre-test snapshot. |

## 6. Problem and improvement

Chrome automatically requested a missing favicon, which made the intended 404 harder to identify. I set an empty inline icon and reloaded. Only the deliberate test failed. Next, I would show longer backup estimates in minutes and hours, as suggested during peer review.
