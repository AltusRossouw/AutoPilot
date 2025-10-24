import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import styles from './VehicleInput.module.css';

// Sample data - in a real app, this would come from an API
const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

const makes = [
  'Acura', 'Audi', 'BMW', 'Chevrolet', 'Dodge', 'Ford', 'GMC', 
  'Honda', 'Hyundai', 'Jeep', 'Kia', 'Lexus', 'Mazda', 'Mercedes-Benz',
  'Nissan', 'Ram', 'Subaru', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo'
];

const modelsByMake = {
  Honda: ['Accord', 'Civic', 'CR-V', 'Pilot', 'Odyssey', 'HR-V'],
  Toyota: ['Camry', 'Corolla', 'RAV4', 'Highlander', '4Runner', 'Tacoma'],
  Ford: ['F-150', 'Mustang', 'Explorer', 'Escape', 'Edge', 'Bronco'],
  Chevrolet: ['Silverado', 'Equinox', 'Malibu', 'Traverse', 'Tahoe', 'Corvette'],
  Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y'],
  BMW: ['3 Series', '5 Series', 'X3', 'X5', 'M3', 'M5'],
  // Add more as needed
};

function VehicleInput() {
  const navigate = useNavigate();
  const { setCurrentVehicle } = useApp();
  const [formData, setFormData] = useState({
    year: '',
    make: '',
    model: '',
    trim: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Reset model if make changes
      ...(name === 'make' && { model: '' })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.year && formData.make && formData.model) {
      setCurrentVehicle(formData);
      navigate('/confirmation');
    }
  };

  const availableModels = formData.make ? (modelsByMake[formData.make] || []) : [];

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.logo}>🚗 AutoPilot</div>
          <h2 className={styles.title}>Enter your vehicle details</h2>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="year">Year</label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="">Select Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="make">Make</label>
            <select
              id="make"
              name="make"
              value={formData.make}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="">Select Make</option>
              {makes.map(make => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="model">Model</label>
            <select
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
              className={styles.select}
              disabled={!formData.make}
            >
              <option value="">Select Model</option>
              {availableModels.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="trim">Trim (optional)</label>
            <input
              type="text"
              id="trim"
              name="trim"
              value={formData.trim}
              onChange={handleChange}
              placeholder="e.g., EX, Sport, Limited"
              className={styles.input}
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Find My Car
          </button>
        </form>

        <button 
          className={styles.backButton}
          onClick={() => navigate('/welcome')}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default VehicleInput;
