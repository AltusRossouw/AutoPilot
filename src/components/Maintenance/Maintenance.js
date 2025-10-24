import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import styles from './Maintenance.module.css';

const maintenanceSchedule = [
  { id: 1, name: 'Oil Change', mileage: 3000, category: 'Engine', frequency: 'Every 3,000-5,000 miles' },
  { id: 2, name: 'Tire Rotation', mileage: 7500, category: 'Tires', frequency: 'Every 5,000-7,500 miles' },
  { id: 3, name: 'Air Filter Replacement', mileage: 15000, category: 'Engine', frequency: 'Every 15,000-30,000 miles' },
  { id: 4, name: 'Brake Inspection', mileage: 12000, category: 'Brakes', frequency: 'Every 12,000 miles' },
  { id: 5, name: 'Battery Check', mileage: 6000, category: 'Electrical', frequency: 'Every 6 months' },
  { id: 6, name: 'Coolant Flush', mileage: 30000, category: 'Fluids', frequency: 'Every 30,000 miles' },
  { id: 7, name: 'Transmission Fluid', mileage: 60000, category: 'Fluids', frequency: 'Every 60,000 miles' },
  { id: 8, name: 'Spark Plugs', mileage: 30000, category: 'Engine', frequency: 'Every 30,000 miles' },
];

const systems = [
  { id: 'engine', name: 'Engine', icon: '🔧' },
  { id: 'brakes', name: 'Brakes', icon: '🛑' },
  { id: 'suspension', name: 'Suspension', icon: '🔩' },
  { id: 'electrical', name: 'Electrical', icon: '⚡' },
  { id: 'fluids', name: 'Fluids', icon: '💧' },
];

function Maintenance() {
  const { addMaintenanceRecord } = useApp();
  const [completedItems, setCompletedItems] = useState([]);

  const handleMarkComplete = (item) => {
    setCompletedItems([...completedItems, item.id]);
    addMaintenanceRecord({
      name: item.name,
      date: new Date().toISOString(),
      type: 'scheduled'
    });
  };

  const handleViewInstructions = (item) => {
    // Navigate to a detailed view or modal
    alert(`Instructions for ${item.name}\n\n1. Gather necessary tools\n2. Follow safety procedures\n3. Complete the maintenance task\n4. Test the results`);
  };

  return (
    <div className={styles.container}>
      <Header title="Maintenance" />
      
      <main className={styles.main}>
        {/* Scheduled Maintenance Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Scheduled Maintenance</h2>
          <div className={styles.maintenanceList}>
            {maintenanceSchedule.map(item => (
              <div 
                key={item.id} 
                className={`${styles.maintenanceCard} ${completedItems.includes(item.id) ? styles.completed : ''}`}
              >
                <div className={styles.maintenanceHeader}>
                  <div className={styles.maintenanceInfo}>
                    <h3 className={styles.maintenanceName}>{item.name}</h3>
                    <p className={styles.maintenanceFrequency}>{item.frequency}</p>
                    <span className={styles.maintenanceCategory}>{item.category}</span>
                  </div>
                  {completedItems.includes(item.id) && (
                    <div className={styles.completedBadge}>✓</div>
                  )}
                </div>
                <div className={styles.maintenanceActions}>
                  <button 
                    className={styles.instructionsButton}
                    onClick={() => handleViewInstructions(item)}
                  >
                    View Instructions
                  </button>
                  {!completedItems.includes(item.id) && (
                    <button 
                      className={styles.completeButton}
                      onClick={() => handleMarkComplete(item)}
                    >
                      Mark as Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Service History */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Service History</h2>
            <button className={styles.viewAllButton}>View All Past Services</button>
          </div>
          <div className={styles.historyPreview}>
            <p className={styles.historyText}>
              {completedItems.length > 0 
                ? `${completedItems.length} service(s) completed recently` 
                : 'No service history yet. Complete maintenance tasks to track your history.'}
            </p>
          </div>
        </section>

        {/* DIY Guides by System */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>DIY Guides by System</h2>
          <div className={styles.systemsGrid}>
            {systems.map(system => (
              <button 
                key={system.id}
                className={styles.systemCard}
                onClick={() => alert(`${system.name} guides coming soon!`)}
              >
                <span className={styles.systemIcon}>{system.icon}</span>
                <span className={styles.systemName}>{system.name}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

export default Maintenance;
