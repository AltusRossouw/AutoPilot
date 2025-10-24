import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import styles from './Confirmation.module.css';

function Confirmation() {
  const navigate = useNavigate();
  const { currentVehicle, addVehicle } = useApp();

  if (!currentVehicle) {
    navigate('/vehicle-input');
    return null;
  }

  const handleConfirm = () => {
    addVehicle(currentVehicle);
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate('/vehicle-input');
  };

  const vehicleDisplay = `${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model}${currentVehicle.trim ? ` ${currentVehicle.trim}` : ''}`;

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.logo}>🚗 AutoPilot</div>
          <h2 className={styles.title}>Is this your vehicle?</h2>
        </div>

        <div className={styles.vehicleCard}>
          <div className={styles.vehicleImage}>
            🚙
          </div>
          <h3 className={styles.vehicleName}>{vehicleDisplay}</h3>
        </div>

        <div className={styles.buttonGroup}>
          <button 
            className={styles.confirmButton}
            onClick={handleConfirm}
          >
            Yes, that's it!
          </button>
          
          <button 
            className={styles.backButton}
            onClick={handleGoBack}
          >
            No, go back
          </button>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;
