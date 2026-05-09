#include <ESP8266WiFi.h>
#include <PubSubClient.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* mqttServer = "test.mosquitto.org";
const int mqttPort = 1883;
const char* mqttTopic = "smartgrid/data";

WiFiClient espClient;
PubSubClient client(espClient);
unsigned long lastPublish = 0;

void connectWiFi() {
  delay(10);
  Serial.println();
  Serial.print("Connecting to WiFi: ");
  Serial.println(ssid);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print('.');
  }
  Serial.println();
  Serial.println("WiFi connected");
  Serial.print("IP address: ");
  Serial.println(WiFi.localIP());
}

void connectMQTT() {
  client.setServer(mqttServer, mqttPort);
  while (!client.connected()) {
    Serial.print("Connecting to MQTT broker...");
    if (client.connect("SMARTGRID-Device")) {
      Serial.println(" connected");
    } else {
      Serial.print(" failed, rc=");
      Serial.print(client.state());
      Serial.println(" retrying in 2 seconds");
      delay(2000);
    }
  }
}

float simulateVoltage() {
  return random(22000, 25000) / 100.0;
}

float simulateCurrent() {
  return random(5, 25) / 1.0;
}

void publishReading() {
  float voltage = simulateVoltage();
  float current = simulateCurrent();
  float power = voltage * current;

  String payload = "{";
  payload += "\"deviceId\": \"ESP8266-SMARTGRID\",";
  payload += "\"voltage\": ";
  payload += voltage;
  payload += ", \"current\": ";
  payload += current;
  payload += ", \"timestamp\": \"";
  payload += millis();
  payload += "\"}";

  if (client.publish(mqttTopic, payload.c_str())) {
    Serial.print("Published: ");
    Serial.println(payload);
  } else {
    Serial.println("Publish failed");
  }
}

void setup() {
  Serial.begin(115200);
  connectWiFi();
  connectMQTT();
}

void loop() {
  if (!client.connected()) {
    connectMQTT();
  }
  client.loop();

  if (millis() - lastPublish > 3000) {
    publishReading();
    lastPublish = millis();
  }
}
