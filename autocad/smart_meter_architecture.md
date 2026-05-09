# Smart Meter Architecture

The smart meter architecture integrates sensing, communication, and analytics.

- Sensors collect voltage and current samples at the distribution point.
- The ESP8266 module computes power values and publishes the data over MQTT.
- The backend service subscribes to the `smartgrid/data` topic and stores readings in MongoDB.
- The React dashboard and Python analytics module consume the same telemetry stream for visualization and alerting.

AutoCAD may be referenced to define the physical smart meter enclosure, mounting plates, and cabling layout.
