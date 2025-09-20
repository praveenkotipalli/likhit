import React from 'react';
import './Features.css';

export default function Features() {
  return (
    <div className="features">
      <div className="page">
        <h2>Key Features</h2>

        <div className="section-card">
          <h3>1. 🔮 Predictive Scaling</h3>
          <p>
            Our AI models analyze historical workload data to <strong>predict future demand</strong>.
            Instead of reacting to traffic spikes after they occur, the system <em>anticipates them</em> 
            and scales resources in advance.
          </p>
        </div>

        <div className="section-card">
          <h3>2. ⚡ Real-Time Auto-Scaling</h3>
          <p>
            Cloud resources are allocated dynamically in <strong>real-time</strong> without human intervention. 
            This ensures smooth application performance during both peak and off-peak periods.
          </p>
        </div>

        <div className="section-card">
          <h3>3. 💰 Cost Optimization</h3>
          <p>
            By removing idle or underutilized resources, the system reduces waste and provides 
            <strong> up to 25%+ cost savings</strong> compared to traditional scaling methods.
          </p>
        </div>

        <div className="section-card">
          <h3>4. 🛠 Multi-Cloud Support</h3>
          <p>
            Designed to work across major providers like <strong>AWS, Azure, and Google Cloud</strong>, 
            giving businesses flexibility and resilience in multi-cloud environments.
          </p>
        </div>

        <div className="section-card">
          <h3>5. 📊 Intelligent Monitoring</h3>
          <p>
            A smart dashboard provides <strong>live metrics, forecasts, and cost insights</strong>. 
            Users can track resource usage and AI-driven scaling decisions in a clear visual format.
          </p>
        </div>

        <div className="section-card">
          <h3>6. 🔒 Reliability & Performance</h3>
          <p>
            The system ensures <strong>high uptime and responsiveness</strong> by keeping 
            applications stable during sudden traffic surges or failures.
          </p>
        </div>

        <div className="section-card">
          <h3>7. 🌱 Scalability for All Industries</h3>
          <p>
            From <strong>e-commerce</strong> to <strong>healthcare</strong> and <strong>IoT platforms</strong>, 
            the system adapts to diverse workloads, proving its value across multiple domains.
          </p>
        </div>
      </div>
    </div>
  );
}
