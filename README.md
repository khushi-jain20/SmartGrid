# SMARTGRID – IoT-Based Smart Energy Monitoring System

An end-to-end smart energy monitoring platform with Arduino/ESP8266 sensor simulation, MQTT data streaming, Node.js/Express backend, MongoDB storage, React dashboard UI, Python analytics subscriber, and AutoCAD architecture documentation.

## Project Structure

- `arduino/` - ESP8266 sketch simulating voltage/current sensor readings and publishing MQTT messages.
- `backend/` - Node.js + Express server with MQTT subscription, MongoDB persistence, JWT authentication, CSV export, and API routes.
- `frontend/` - React dashboard with live energy display, fault alerts, charts, and admin login.
- `python_client/` - Python MQTT analytics subscriber computing average power, max voltage, and fault counts.
- `autocad/` - Documentation for sensor placement, electrical schematic, wiring diagram, and smart meter architecture.

## Features

- Simulated voltage/current data from ESP8266 over MQTT
- MQTT topic: `smartgrid/data`
- MongoDB storage of sensor readings
- REST API: `GET /api/energy`
- Abnormal power alert for power > 3000W
- JWT-based admin authentication
- CSV export of sensor history
- Responsive dark React dashboard with charts and status indicators
- Python analytics module with live console output
- AutoCAD integration documentation

## Setup

### Backend

1. Navigate to `backend/`
2. Copy `.env.example` to `.env`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to `frontend/`
2. Copy `.env.example` to `.env`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the React app:
   ```bash
   npm start
   ```

### Python Analytics

1. Navigate to `python_client/`
2. Copy `.env.example` to `.env`
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the analytics module:
   ```bash
   python mqtt_analytics.py
   ```

### Arduino / ESP8266

- Open `arduino/smartgrid_sensor_simulator.ino` in Arduino IDE.
- Update your Wi-Fi credentials and MQTT broker settings.
- Upload to an ESP8266 device.

## AutoCAD Documentation

See the `autocad/` folder for guidance on sensor placement, wiring, and smart meter architecture.

## Notes

- The backend seeds an admin user from environment variables on first startup.
- The dashboard polls the API every 3 seconds and highlights alerts in real time.
- The Python client performs analytics and counts faults from the same MQTT stream.
