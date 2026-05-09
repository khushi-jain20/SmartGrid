import json
import os
from collections import deque
from statistics import mean

import paho.mqtt.client as mqtt
from dotenv import load_dotenv

load_dotenv()

BROKER_URL = os.getenv('MQTT_BROKER_URL', 'mqtt://test.mosquitto.org')
MQTT_TOPIC = os.getenv('MQTT_TOPIC', 'smartgrid/data')

window = deque(maxlen=50)


def parse_payload(payload):
    try:
        data = json.loads(payload)
        voltage = float(data.get('voltage', 0))
        current = float(data.get('current', 0))
        power = voltage * current
        return {
            'deviceId': data.get('deviceId', 'smartgrid-device'),
            'voltage': voltage,
            'current': current,
            'power': power,
            'timestamp': data.get('timestamp')
        }
    except Exception as e:
        print('Invalid payload:', e)
        return None


def display_stats():
    if not window:
        return

    voltages = [item['voltage'] for item in window]
    powers = [item['power'] for item in window]
    faults = sum(1 for item in window if item['power'] > 3000)

    print('--- Analytics ---')
    print(f'Average Power: {mean(powers):.2f} W')
    print(f'Max Voltage: {max(voltages):.2f} V')
    print(f'Fault Count: {faults}')
    print('-----------------')


def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print('Python analytics connected to MQTT broker.')
        client.subscribe(MQTT_TOPIC)
        print(f'Subscribed to topic: {MQTT_TOPIC}')
    else:
        print('Connection failed with status', rc)


def on_message(client, userdata, msg):
    payload = msg.payload.decode('utf-8')
    reading = parse_payload(payload)
    if not reading:
        return

    window.append(reading)
    fault = reading['power'] > 3000

    print(f"Device: {reading['deviceId']} | Voltage: {reading['voltage']} V | Current: {reading['current']} A | Power: {reading['power']:.2f} W | Fault: {'YES' if fault else 'NO'}")
    display_stats()


if __name__ == '__main__':
    broker = BROKER_URL.replace('mqtt://', '').replace('tcp://', '')
    client = mqtt.Client('smartgrid-python-analytics')
    client.on_connect = on_connect
    client.on_message = on_message

    try:
        host, port = broker.split(':') if ':' in broker else (broker, 1883)
        client.connect(host, int(port))
        client.loop_forever()
    except Exception as exc:
        print('Unable to connect to MQTT broker:', exc)
