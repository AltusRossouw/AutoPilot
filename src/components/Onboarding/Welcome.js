import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Welcome.module.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>🚗</div>
          <h1 className={styles.logoText}>AutoPilot</h1>
        </div>
        
        <p className={styles.tagline}>
          Your personal car assistant.
        </p>
        
        <button 
          className={styles.startButton}
          onClick={() => navigate('/vehicle-input')}
        >
          Let's get started
        </button>
      </div>
    </div>
  );
}

export default Welcome;
