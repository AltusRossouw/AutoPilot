import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './BottomNav.module.css';

function BottomNav() {
  return (
    <nav className={styles.nav}>
      <NavLink 
        to="/dashboard" 
        className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
      >
        <span className={styles.icon}>🏠</span>
        <span className={styles.label}>Home</span>
      </NavLink>

      <NavLink 
        to="/maintenance" 
        className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
      >
        <span className={styles.icon}>🔧</span>
        <span className={styles.label}>Maintenance</span>
      </NavLink>

      <NavLink 
        to="/repair" 
        className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
      >
        <span className={styles.icon}>🛠️</span>
        <span className={styles.label}>Repair</span>
      </NavLink>

      <NavLink 
        to="/ai-chat" 
        className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
      >
        <span className={styles.icon}>💬</span>
        <span className={styles.label}>AI Chat</span>
      </NavLink>
    </nav>
  );
}

export default BottomNav;
