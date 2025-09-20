import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Dashboard() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // Chart data
  const usageData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'CPU Usage (%)',
        data: [30, 45, 55, 70, 65, 80],
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  const costData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Cost ($)',
        data: [120, 95, 130, 110, 90, 105],
        backgroundColor: '#38bdf8'
      }
    ]
  };

  const performanceData = {
    labels: ['Optimal', 'Warning', 'Critical'],
    datasets: [
      {
        data: [70, 20, 10],
        backgroundColor: ['#22c55e', '#facc15', '#ef4444']
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>📊 Cloud Resource Dashboard</h2>
        <p>Welcome back, {currentUser.displayName || currentUser.email}!</p>
      </div>
      
      <div className="charts">
        <div className="chart-card">
          <h3>Resource Usage</h3>
          <Line data={usageData} options={chartOptions} />
        </div>
        
        <div className="chart-card">
          <h3>Cost Trend</h3>
          <Bar data={costData} options={chartOptions} />
        </div>
        
        <div className="chart-card">
          <h3>Performance Metrics</h3>
          <Pie data={performanceData} options={chartOptions} />
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h4>Current CPU Usage</h4>
          <div className="stat-value">65%</div>
        </div>
        <div className="stat-card">
          <h4>Monthly Cost</h4>
          <div className="stat-value">$105</div>
        </div>
        <div className="stat-card">
          <h4>Instances Running</h4>
          <div className="stat-value">12</div>
        </div>
        <div className="stat-card">
          <h4>Cost Savings</h4>
          <div className="stat-value">25%</div>
        </div>
      </div>
    </div>
  );
}
