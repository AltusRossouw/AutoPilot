import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import { problemsDatabase, problemCategories } from '../../data/problemsData';
import styles from './Repair.module.css';

function Repair() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would filter problems based on search
    console.log('Searching for:', searchQuery);
  };

  const handleProblemClick = (problemId) => {
    navigate(`/repair/${problemId}`);
  };

  return (
    <div className={styles.container}>
      <Header title="Repair" />
      
      <main className={styles.main}>
        {/* Search Bar */}
        <div className={styles.searchSection}>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Search for a problem or symptom..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
              🔍
            </button>
          </form>
        </div>

        {/* Quick Access Problems */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Common Problems</h2>
          <div className={styles.quickProblems}>
            {Object.values(problemsDatabase).map(problem => (
              <button
                key={problem.id}
                className={styles.problemCard}
                onClick={() => handleProblemClick(problem.id)}
              >
                <span className={styles.problemIcon}>{problem.icon}</span>
                <div className={styles.problemInfo}>
                  <h3 className={styles.problemTitle}>{problem.title}</h3>
                  <p className={styles.problemCategory}>{problem.category}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Browse by Category</h2>
          <div className={styles.categoriesGrid}>
            {problemCategories.map(category => (
              <button
                key={category.id}
                className={styles.categoryCard}
                onClick={() => console.log('Category:', category.name)}
              >
                <span className={styles.categoryIcon}>{category.icon}</span>
                <span className={styles.categoryName}>{category.name}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

export default Repair;
