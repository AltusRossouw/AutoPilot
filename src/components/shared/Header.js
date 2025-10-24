import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import styles from './Header.module.css';

function Header({ title }) {
  const navigate = useNavigate();
  const { currentVehicle } = useApp();

  const vehicleDisplay = currentVehicle 
    ? `${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model}`
    : 'My Vehicle';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>🚗 AutoPilot</div>
        {title && <h1 className={styles.title}>{title}</h1>}
      </div>
      
      <div className={styles.right}>
        <div className={styles.vehicleName}>{vehicleDisplay}</div>
        <button 
          className={styles.settingsButton}
          onClick={() => navigate('/settings')}
          aria-label="Settings"
        >
          ⚙️
        </button>
      </div>
    </header>
  );
}

export default Header;
