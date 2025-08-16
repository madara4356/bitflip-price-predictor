import { useState, useEffect } from 'react';
import styles from '../styles/Predictor.module.css';

export default function Home() {
  const [price, setPrice] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price })
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      setResult({ error: "Prediction failed. Please try again." });
    }
    setLoading(false);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Bitflip Price Predictor</h1>
      <p className={styles.subtitle}>Enter the current Bitflip price to predict the next movement</p>
      
      <div className={styles.inputGroup}>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="e.g. 117462.5"
          className={styles.input}
        />
        <button 
          onClick={handlePredict}
          disabled={loading || !price}
          className={styles.button}
        >
          {loading ? (
            <>
              <span className={styles.spinner}></span>
              Predicting...
            </>
          ) : 'Predict'}
        </button>
      </div>

      {result && (
        <div className={`${styles.result} ${result.error ? styles.error : ''}`}>
          {result.error ? (
            <p>{result.error}</p>
          ) : (
            <>
              <h3>Prediction Result</h3>
              <p>Current Price: ${result.currentPrice}</p>
              <p>Predicted in 15s: ${result.predictedPrice}</p>
              <p className={styles.recommendation}>
                Recommendation: <strong>{result.recommendation}</strong>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}