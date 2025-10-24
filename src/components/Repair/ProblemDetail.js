import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import { problemsDatabase } from '../../data/problemsData';
import styles from './ProblemDetail.module.css';

function ProblemDetail() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const [expandedCause, setExpandedCause] = useState(null);

  const problem = problemsDatabase[problemId];

  if (!problem) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.notFound}>
          <h2>Problem not found</h2>
          <button onClick={() => navigate('/repair')} className={styles.backButton}>
            Back to Repair
          </button>
        </div>
        <BottomNav />
      </div>
    );
  }

  const toggleCause = (causeId) => {
    setExpandedCause(expandedCause === causeId ? null : causeId);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return '#4caf50';
      case 'moderate': return '#ff9800';
      case 'hard': return '#f44336';
      default: return '#999';
    }
  };

  return (
    <div className={styles.container}>
      <Header />
      
      <main className={styles.main}>
        <button 
          className={styles.backLink}
          onClick={() => navigate('/repair')}
        >
          ← Back to Repair
        </button>

        <div className={styles.problemHeader}>
          <span className={styles.problemIcon}>{problem.icon}</span>
          <div>
            <h1 className={styles.problemTitle}>{problem.title}</h1>
            <p className={styles.problemDescription}>{problem.description}</p>
          </div>
        </div>

        <div className={styles.causesSection}>
          <h2 className={styles.sectionTitle}>Possible Causes</h2>
          
          {problem.causes.map((cause) => (
            <div key={cause.id} className={styles.causeCard}>
              <div 
                className={styles.causeHeader}
                onClick={() => toggleCause(cause.id)}
              >
                <div className={styles.causeInfo}>
                  <h3 className={styles.causeName}>{cause.name}</h3>
                  <div className={styles.causeMetadata}>
                    <span 
                      className={styles.difficultyBadge}
                      style={{ backgroundColor: getDifficultyColor(cause.difficulty) }}
                    >
                      {cause.difficulty}
                    </span>
                    <span className={styles.costBadge}>
                      Est. Cost: {cause.estimatedCost}
                    </span>
                  </div>
                </div>
                <span className={styles.expandIcon}>
                  {expandedCause === cause.id ? '▼' : '▶'}
                </span>
              </div>

              {expandedCause === cause.id && (
                <div className={styles.troubleshootingSteps}>
                  <h4 className={styles.stepsTitle}>Troubleshooting Steps:</h4>
                  <ol className={styles.stepsList}>
                    {cause.steps.map((step, index) => (
                      <li key={index} className={styles.stepItem}>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.actionSection}>
          <button 
            className={styles.mechanicButton}
            onClick={() => alert('Finding local mechanics... (Feature coming soon!)')}
          >
            🔧 Find Local Mechanic
          </button>
          <button 
            className={styles.chatButton}
            onClick={() => navigate('/ai-chat', { state: { initialQuestion: `Help me with ${problem.title}` } })}
          >
            💬 Ask AI for Help
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default ProblemDetail;
