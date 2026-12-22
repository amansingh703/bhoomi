import React, { useState, useEffect } from 'react';
import cropData from './cropData.json';
import './MarketTracker.css';

const MarketTracker = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadCrops = () => {
      setLoading(true);
      setError(null);
      try {
        setTimeout(() => {
          if (isMounted) {
            const cropsArray = cropData.crops.map((crop) => ({
              crop: crop.name,
              prices: crop.states.slice(0, 5).map((state) => ({
                region: state.state,
                pricePerUnit: `₹${state.msp_per_quintal}/quintal`,
                date: cropData.date
              }))
            }));
            setCrops(cropsArray);
            setLoading(false);
          }
        }, 500);
      } catch (err) {
        console.error('Failed to load crop data:', err);
        if (isMounted) {
          setError('Failed to load crop prices. Please try again later.');
          setLoading(false);
        }
      }
    };

    loadCrops();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="market-tracker-container">
      {error && <p className="error-message">{error}</p>}
      {loading ? (
        <div className="loader">Loading crop prices...</div>
      ) : (
        <div className="card-grid">
          {crops.length > 0 ? (
            crops.map((crop, index) => (
              <div key={index} className="card">
                <h4 className="crop-name">{crop.crop}</h4>
                <div className="price-details">
                  {crop.prices.map((price, idx) => (
                    <p key={idx} className="price-item">
                      <strong>{price.region}:</strong> {price.pricePerUnit}
                    </p>
                  ))}
                  <span className="date">(Last Updated: {crop.prices[0].date})</span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No crops available.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MarketTracker;
