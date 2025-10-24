import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import styles from './Dashboard.module.css';

function Dashboard() {
  const navigate = useNavigate();
  const [aiQuestion, setAiQuestion] = useState('');

  const handleAskAI = (e) => {
    e.preventDefault();
    if (aiQuestion.trim()) {
      navigate('/ai-chat', { state: { initialQuestion: aiQuestion } });
    }
  };

  return (
    <div className={styles.container}>
      <Header />
      
      <main className={styles.main}>
        <div className={styles.cards}>
          {/* Next Scheduled Maintenance Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>🔧</span>
              <h2 className={styles.cardTitle}>Next Scheduled Maintenance</h2>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.maintenanceItem}>
                <div className={styles.maintenanceInfo}>
                  <span className={styles.maintenanceLabel}>Oil Change</span>
                  <span className={styles.maintenanceDue}>due in 2,000 miles</span>
                </div>
                <div className={styles.statusIndicator} data-status="warning">⚠️</div>
              </div>
              <div className={styles.maintenanceItem}>
                <div className={styles.maintenanceInfo}>
                  <span className={styles.maintenanceLabel}>Tire Rotation</span>
                  <span className={styles.maintenanceDue}>due in 5,000 miles</span>
                </div>
                <div className={styles.statusIndicator} data-status="ok">✓</div>
              </div>
              <button 
                className={styles.cardButton}
                onClick={() => navigate('/maintenance')}
              >
                View Maintenance Schedule
              </button>
            </div>
          </div>

          {/* Common Problems Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>🛠️</span>
              <h2 className={styles.cardTitle}>Common Problems</h2>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.problemsList}>
                <button 
                  className={styles.problemItem}
                  onClick={() => navigate('/repair/engine-light')}
                >
                  <span>💡</span>
                  <span>Engine Light On?</span>
                </button>
                <button 
                  className={styles.problemItem}
                  onClick={() => navigate('/repair/squeaky-brakes')}
                >
                  <span>🔊</span>
                  <span>Squeaky Brakes?</span>
                </button>
                <button 
                  className={styles.problemItem}
                  onClick={() => navigate('/repair/battery-issues')}
                >
                  <span>🔋</span>
                  <span>Battery Issues?</span>
                </button>
              </div>
              <button 
                className={styles.cardButton}
                onClick={() => navigate('/repair')}
              >
                Explore Common Issues
              </button>
            </div>
          </div>

          {/* Ask AutoPilot AI Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>💬</span>
              <h2 className={styles.cardTitle}>Ask AutoPilot AI</h2>
            </div>
            <div className={styles.cardContent}>
              <p className={styles.cardDescription}>
                Got a question? Ask our AI assistant.
              </p>
              <form onSubmit={handleAskAI} className={styles.aiForm}>
                <input
                  type="text"
                  placeholder="Ask anything..."
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  className={styles.aiInput}
                />
                <button type="submit" className={styles.aiButton}>
                  Go
                </button>
              </form>
            </div>
          </div>

          {/* Vehicle Health Score Card */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>💚</span>
              <h2 className={styles.cardTitle}>Vehicle Health Score</h2>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.healthScore}>
                <div className={styles.scoreCircle} data-status="good">
                  <span className={styles.scoreValue}>Good</span>
                </div>
                <div className={styles.healthDetails}>
                  <div className={styles.healthItem}>
                    <span>Engine</span>
                    <span className={styles.healthStatus} data-status="good">✓</span>
                  </div>
                  <div className={styles.healthItem}>
                    <span>Brakes</span>
                    <span className={styles.healthStatus} data-status="good">✓</span>
                  </div>
                  <div className={styles.healthItem}>
                    <span>Tires</span>
                    <span className={styles.healthStatus} data-status="warning">⚠️</span>
                  </div>
                </div>
              </div>
              <p className={styles.lastScanned}>Last scanned: 2 days ago</p>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default Dashboard;
