import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about">
      <div className="page">
        <h2>About This Project</h2>

        <div className="section-card">
          <h3>1. 🌍 Background</h3>
          <p>
            Cloud computing has become the backbone of modern digital services. However, businesses constantly face a trade-off: 
            <strong> more resources = higher cost</strong>, while <strong>fewer resources = poor performance</strong>.
            Traditional rule-based auto-scaling methods often fail to handle unpredictable workloads effectively.
          </p>
        </div>

        <div className="section-card">
          <h3>2. 🎯 Problem Statement</h3>
          <ol>
            <li>Over-provisioning wastes money by keeping idle resources active.</li>
            <li>Under-provisioning risks downtime, slow performance, and user dissatisfaction.</li>
            <li>Static scaling rules are rigid and cannot predict sudden traffic spikes.</li>
          </ol>
        </div>

        <div className="section-card">
          <h3>3. 💡 Our Solution</h3>
          <p>
            We designed an <strong>AI-Driven Auto-Scaling System</strong> that uses <em>machine learning models</em> to predict 
            workload demand and allocate cloud resources dynamically in <strong>real-time</strong>. 
            This ensures both <strong>cost efficiency</strong> and <strong>high performance</strong>.
          </p>
        </div>

        <div className="section-card">
          <h3>4. ⚙ Methodology</h3>
          <ol>
            <li><strong>Data Collection:</strong> Workload metrics (CPU, memory, traffic).</li>
            <li><strong>Model Training:</strong> Predictive ML algorithms for workload forecasting.</li>
            <li><strong>Decision Engine:</strong> AI logic decides scaling actions.</li>
            <li><strong>Cloud Integration:</strong> Applied scaling to AWS/Azure/GCP in real time.</li>
          </ol>
        </div>

        <div className="section-card">
          <h3>5. 📊 Key Highlights</h3>
          <ol>
            <li>⚡ Maintains smooth performance during traffic surges.</li>
            <li>💰 Achieves <strong>25%+ cost savings</strong>.</li>
            <li>🔮 Uses predictive scaling, not reactive thresholds.</li>
            <li>🛠 Works across multiple cloud providers.</li>
          </ol>
        </div>

        <div className="section-card">
          <h3>6. 🚀 Impact</h3>
          <p>
            Our system proves that <strong>AI in infrastructure</strong> can reduce costs and improve efficiency. 
            Businesses benefit from <strong>lower bills, fewer outages, and reliable performance</strong>.
          </p>
        </div>

        <div className="section-card">
          <h3>7. 📚 Future Scope</h3>
          <ol>
            <li>Multi-cloud integration for greater flexibility.</li>
            <li>Reinforcement learning for self-improving models.</li>
            <li>Advanced dashboards for real-time visibility.</li>
            <li>Applications in e-commerce, IoT, and healthcare.</li>
          </ol>
        </div>

        <div className="section-card">
          <h3>8. ✅ Conclusion</h3>
          <p>
            This capstone project highlights how <strong>AI + Cloud</strong> can solve real-world challenges. 
            Predictive, intelligent scaling is the <strong>future of cloud management</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
