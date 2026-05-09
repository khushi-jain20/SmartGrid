const { createObjectCsvStringifier } = require('csv-writer');

module.exports = data => {
  const csvStringifier = createObjectCsvStringifier({
    header: [
      { id: 'timestamp', title: 'Timestamp' },
      { id: 'deviceId', title: 'Device ID' },
      { id: 'voltage', title: 'Voltage(V)' },
      { id: 'current', title: 'Current(A)' },
      { id: 'power', title: 'Power(W)' },
      { id: 'isFault', title: 'Fault' },
      { id: 'deviceStatus', title: 'Device Status' }
    ]
  });

  return csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(data.map(item => ({
    timestamp: item.timestamp,
    deviceId: item.deviceId,
    voltage: item.voltage,
    current: item.current,
    power: item.power,
    isFault: item.isFault ? 'YES' : 'NO',
    deviceStatus: item.deviceStatus
  })));
};
