import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const LineChart = ({ data }) => {
  const options = {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { labels: { color: '#d8d8d8' } }
    },
    scales: {
      x: { grid: { color: '#333' }, ticks: { color: '#ddd' } },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        grid: { color: '#333' },
        ticks: { color: '#ddd' }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#ddd' }
      }
    }
  };

  return <Line data={data} options={options} />;
};

export default LineChart;
