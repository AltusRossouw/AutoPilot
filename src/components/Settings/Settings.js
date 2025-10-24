import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import styles from './Settings.module.css';

function Settings() {
  const navigate = useNavigate();
  const { vehicles, currentVehicle, setCurrentVehicle, deleteVehicle, clearChatHistory } = useApp();
  const [notifications, setNotifications] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const handleVehicleSelect = (vehicle) => {
    setCurrentVehicle(vehicle);
  };

  const handleDeleteVehicle = (vehicleId) => {
    deleteVehicle(vehicleId);
    setShowDeleteConfirm(null);
  };

  const handleSignOut = () => {
    if (window.confirm('Are you sure you want to sign out? This will clear all your data.')) {
      localStorage.clear();
      window.location.href = '/welcome';
    }
  };

  return (
    <div className={styles.container}>
      <Header title="Settings" />
      
      <main className={styles.main}>
        {/* My Vehicles Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>My Vehicles</h2>
            <button 
              className={styles.addButton}
              onClick={() => navigate('/vehicle-input')}
            >
              + Add Vehicle
            </button>
          </div>

          <div className={styles.vehiclesList}>
            {vehicles.length === 0 ? (
              <p className={styles.emptyMessage}>No vehicles added yet.</p>
            ) : (
              vehicles.map((vehicle) => (
                <div 
                  key={vehicle.id} 
                  className={`${styles.vehicleCard} ${
                    currentVehicle?.id === vehicle.id ? styles.activeVehicle : ''
                  }`}
                >
                  <div 
                    className={styles.vehicleInfo}
                    onClick={() => handleVehicleSelect(vehicle)}
                  >
                    <span className={styles.vehicleIcon}>🚗</span>
                    <div className={styles.vehicleDetails}>
                      <h3 className={styles.vehicleName}>
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </h3>
                      {vehicle.trim && (
                        <p className={styles.vehicleTrim}>{vehicle.trim}</p>
                      )}
                    </div>
                    {currentVehicle?.id === vehicle.id && (
                      <span className={styles.activeBadge}>Current</span>
                    )}
                  </div>
                  
                  {showDeleteConfirm === vehicle.id ? (
                    <div className={styles.deleteConfirm}>
                      <p>Delete this vehicle?</p>
                      <div className={styles.deleteButtons}>
                        <button
                          className={styles.confirmDelete}
                          onClick={() => handleDeleteVehicle(vehicle.id)}
                        >
                          Yes
                        </button>
                        <button
                          className={styles.cancelDelete}
                          onClick={() => setShowDeleteConfirm(null)}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className={styles.deleteButton}
                      onClick={() => setShowDeleteConfirm(vehicle.id)}
                    >
                      🗑️
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Profile Settings Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Profile Settings</h2>
          <div className={styles.settingsCard}>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Notifications</span>
                <span className={styles.settingDescription}>
                  Get reminders for maintenance schedules
                </span>
              </div>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
          </div>
        </section>

        {/* App Preferences Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>App Preferences</h2>
          <div className={styles.settingsCard}>
            <button 
              className={styles.settingItem}
              onClick={() => alert('Theme settings coming soon!')}
            >
              <span className={styles.settingIcon}>🎨</span>
              <span className={styles.settingLabel}>Theme</span>
              <span className={styles.settingValue}>Light</span>
            </button>
            
            <button 
              className={styles.settingItem}
              onClick={() => clearChatHistory()}
            >
              <span className={styles.settingIcon}>💬</span>
              <span className={styles.settingLabel}>Clear Chat History</span>
            </button>
          </div>
        </section>

        {/* Help & Support Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Help & Support</h2>
          <div className={styles.settingsCard}>
            <button 
              className={styles.settingItem}
              onClick={() => alert('FAQ coming soon!')}
            >
              <span className={styles.settingIcon}>❓</span>
              <span className={styles.settingLabel}>FAQ</span>
            </button>
            
            <button 
              className={styles.settingItem}
              onClick={() => alert('Contact support coming soon!')}
            >
              <span className={styles.settingIcon}>📧</span>
              <span className={styles.settingLabel}>Contact Support</span>
            </button>
            
            <button 
              className={styles.settingItem}
              onClick={() => alert('AutoPilot v1.0.0')}
            >
              <span className={styles.settingIcon}>ℹ️</span>
              <span className={styles.settingLabel}>About</span>
              <span className={styles.settingValue}>v1.0.0</span>
            </button>
          </div>
        </section>

        {/* Sign Out Section */}
        <section className={styles.section}>
          <button 
            className={styles.signOutButton}
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

export default Settings;
