const EnergyReading = require('../models/EnergyReading');
const csvWriter = require('../utils/csvExport');

exports.getEnergy = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 20;
    const readings = await EnergyReading.find().sort({ timestamp: -1 }).limit(limit).lean();
    const allRecent = await EnergyReading.find().sort({ timestamp: -1 }).limit(50).lean();

    const averagePower = allRecent.reduce((sum, item) => sum + item.power, 0) / (allRecent.length || 1);
    const maxVoltage = allRecent.reduce((max, item) => Math.max(max, item.voltage), 0);
    const faultCount = allRecent.filter(item => item.isFault).length;
    const lastReading = readings[0];
    const deviceStatus = lastReading && new Date() - new Date(lastReading.timestamp) < 12000 ? 'online' : 'offline';

    res.json({
      recentReadings: readings,
      stats: {
        averagePower: Number(averagePower.toFixed(2)),
        maxVoltage,
        faultCount,
        deviceStatus
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.exportEnergyCsv = async (req, res, next) => {
  try {
    const readings = await EnergyReading.find().sort({ timestamp: -1 }).limit(200).lean();
    const csv = csvWriter(readings);
    res.header('Content-Type', 'text/csv');
    res.attachment('smartgrid-energy-history.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};
