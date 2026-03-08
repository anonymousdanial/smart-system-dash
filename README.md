This code was made for assignment 2 of smart systems. It is a continuation of the previous assignment which is a presence detecter for a door. 

The things we will include on our dashboard are
1. an alert system(just a dot) to alert when presence is detected
2. an alert system to alert if the current conditions is not good
3. a graph to show a timeline of 
    i. people passing
    ii. people passing when it is safe and not safe
    iii. how long people pass when it is safe and not safe

## Getting started ⚙️

This project is a standard Create React App. After cloning or opening the workspace, install dependencies and start the development server:

```bash
npm install
# install chart library used by the dashboard
npm install recharts
npm start
```

The dashboard component lives in `src/pages/Dash.js` and uses a handful of small components under `src/components/`.

### Extending the dashboard 📈

The current implementation now pulls every 5 seconds from `/stats` and displays
information on a single, non‑scrollable page:

- **Door presence** – a simple dot shown inline in the header.
- **Temperature reading** – the most recent value displayed in a card.
- **Humidity reading** – likewise, most recent value in a card.

Cards are styled with modern UI rules and the layout is built with CSS grid in
`dash.css`.  The default appearance now uses a navy‑blue colour scheme with
light text and bright accent colours.  A gradient background and polished card
shadows give the page a more dynamic, less “normal Spongebob” look.  All
components are React hooks‑based and live under `src/pages` and
`src/components`.

Two larger time‑series charts (temperature and humidity) appear under the
status cards.  They plot actual time labels and keep up to one hour of data;
older samples are automatically dropped.  These graphs are rendered with
`src/components/TimeChart.js`.

- To adapt the fetch interval or endpoint, modify the `fetchStats` function in
  `src/pages/Dash.js`.
- You can add more cards or replace the sparklines with larger charts if the page
  remains within the viewport height.

The page is intentionally kept single‑screen; no scrollbar should appear on a typical
desktop viewport.  Additional items would need to be displayed in modals or via a
vertical accordion to maintain the non‑scrolling requirement.

### Running the Python API server 🐍

A simple Flask service is provided in `server.py`.  It listens on port **5000** and exposes three endpoints:

| Endpoint | Method | Payload | Description |
|----------|--------|---------|-------------|
| `/presence` | POST | `{ "present": "yes" }` | log a presence event (only "yes" is accepted) |
| `/reading` | POST | `{ "temperature": 24, "humidity": 50 }` | record a sensor reading if presence was reported recently |
| `/stats` | GET | — | return processed data (alerts + timeline) for the frontend |

The `/stats` response now also includes `currentTemp` and `currentHumidity` (latest
values seen) so that a simple display can show the most recent readings without
parsing `rawReadings`.

To start the server you need Flask (and flask‑cors):

```bash
pip install flask flask-cors
python server.py
```

The React frontend can then `fetch('http://localhost:5000/stats')` to obtain the
data structure used in `Dash.js`.

You can post sensor data from your hardware or another script; the server keeps everything
in memory for the lifetime of the process, and the `make_timeline_data` helper groups
readings into ten‑minute slots and calculates safe/unsafe counts based on simple
thresholds.
