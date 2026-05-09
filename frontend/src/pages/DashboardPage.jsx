import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEnergy, exportCsv } from '../services/api.js';
import LineChart from '../components/LineChart.jsx';
import Spinner from '../components/Spinner.jsx';

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchEnergy = async () => {
    try {
      const response = await getEnergy();
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch energy data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnergy();
    const interval = setInterval(fetchEnergy, 3000);
    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => {
    if (!data) return null;
    const reversed = [...data.recentReadings].reverse();
    return {
      labels: reversed.map(reading => new Date(reading.timestamp).toLocaleTimeString()),
      datasets: [
        {
          label: 'Power (W)',
          data: reversed.map(reading => reading.power),
          borderColor: '#64e0ff',
          backgroundColor: 'rgba(100, 224, 255, 0.16)',
          tension: 0.3,
          yAxisID: 'y'
        },
        {
          label: 'Voltage (V)',
          data: reversed.map(reading => reading.voltage),
          borderColor: '#f8a700',
          backgroundColor: 'rgba(248, 167, 0, 0.16)',
          tension: 0.3,
          yAxisID: 'y1'
        }
      ]
    };
  }, [data]);

  const logout = () => {
    localStorage.removeItem('smartgrid_token');
    navigate('/login');
  };

  const handleExport = async () => {
    try {
      const response = await exportCsv();
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'smartgrid-energy-history.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError('Unable to export CSV.');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <div>
          <h1>SMARTGRID Dashboard</h1>
          <p>IoT energy monitoring and alerting system</p>
        </div>
        <div className="topbar-actions">
          <button className="ghost-button" onClick={handleExport}>
            Export CSV
          </button>
          <button className="ghost-button danger" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {error && <div className="alert error">{error}</div>}

      <section className="status-panel">
        <div className="status-pill">
          <span className={`status-dot ${data.stats.deviceStatus}`}></span>
          Device {data.stats.deviceStatus}
        </div>
        <div className="status-pill">Average Power: {data.stats.averagePower} W</div>
        <div className="status-pill">Max Voltage: {data.stats.maxVoltage} V</div>
        <div className="status-pill">Fault Count: {data.stats.faultCount}</div>
      </section>

      <section className="overview-grid">
        <div className="card">
          <h2>Voltage</h2>
          <p>{data.recentReadings[0]?.voltage ?? '--'} V</p>
        </div>
        <div className="card">
          <h2>Current</h2>
          <p>{data.recentReadings[0]?.current ?? '--'} A</p>
        </div>
        <div className="card">
          <h2>Power</h2>
          <p>{data.recentReadings[0]?.power ?? '--'} W</p>
        </div>
        <div className="card alert-card">
          <h2>Fault Alerts</h2>
          <p>{data.stats.faultCount > 0 ? 'Abnormal power events detected' : 'No faults detected'}</p>
        </div>
      </section>

      <section className="chart-grid">
        <div className="chart-card">
          <h3>Live Energy Trends</h3>
          {chartData ? <LineChart data={chartData} /> : <p>No chart data available.</p>}
        </div>
        <div className="history-card">
          <h3>Recent History</h3>
          <div className="history-list">
            {data.recentReadings.map(reading => (
              <div className="history-row" key={reading._id}>
                <span>{new Date(reading.timestamp).toLocaleTimeString()}</span>
                <span>{reading.power}W</span>
                <span>{reading.voltage}V</span>
                <span>{reading.isFault ? 'FAULT' : 'OK'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
