# Project Media Guide

Place project photographs and videos in the folders below, then register them in `src/content/media.ts`.

## Folder map

| Folder | Project |
|---|---|
| `temperature-controlled-ac/` | Temperature-Controlled Homemade AC (PLC) |
| `plc-traffic-control/` | PLC Traffic Control System |
| `smoke-flame-detection/` | IoT Smoke and Flame Detection |
| `pcb-development/` | Electronic Circuit and PCB Development |
| `3d-object-scanner/` | Raspberry Pi 3D Object Scanner |
| `tokslip/` | Tokslip (optional screenshots) |
| `online-bookstore/` | Bookstore app (optional screenshots) |
| `profile/` | Homepage portrait (`portrait.jpg` recommended) |
| `unassigned/` | Files not yet confidently mapped to a project |

## Current assignments

- Smoke / flame detection: electrical-work.jpg, hardware-prototype.jpg, sensor-demo.mp4
- PCB development: draft-schematic.jpg, motor-control-schematic.jpg
- 3D object scanner: hardware.jpg, usage-flowchart.jpg, motor-driver-schematic.jpg

## Adding new media

1. Copy the file into the correct project folder under `public/media/`.
2. Open `src/content/media.ts`.
3. Add an entry with `src`, `alt`, `type` (`image` or `video`), and optional `caption`.
4. Prefer descriptive filenames; keep original aspect ratios.
