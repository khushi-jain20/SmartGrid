const mqtt = require('mqtt');
const EnergyReading = require('../models/EnergyReading');

let client;

const connect = () => {
  const brokerUrl = process.env.MQTT_BROKER_URL;
  const topic = process.env.MQTT_TOPIC || 'smartgrid/data';

  client = mqtt.connect(brokerUrl);

  client.on('connect', () => {
    console.log(`Connected to MQTT broker at ${brokerUrl}`);
    client.subscribe(topic, { qos: 0 }, error => {
      if (error) {
        console.error('MQTT subscription error:', error.message);
      } else {
        console.log(`Subscribed to MQTT topic: ${topic}`);
      }
    });
  });

  client.on('message', async (topic, message) => {
    try {
      const payload = JSON.parse(message.toString());
      const power = Number((payload.voltage * payload.current).toFixed(2));
      const isFault = power > 3000;

      const reading = new EnergyReading({
        deviceId: payload.deviceId || 'smartgrid-device',
        voltage: payload.voltage,
        current: payload.current,
        power,
        isFault,
        deviceStatus: 'online',
        timestamp: new Date(payload.timestamp || Date.now())
      });

      await reading.save();
      if (isFault) {
        console.warn(`Abnormal power usage detected: ${power}W`);
      }
    } catch (error) {
      console.error('Failed to parse MQTT payload:', error.message);
    }
  });

  client.on('error', error => {
    console.error('MQTT client error:', error.message);
  });
};

module.exports = { connect };
