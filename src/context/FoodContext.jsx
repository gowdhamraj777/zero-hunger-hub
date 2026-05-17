import { createContext, useContext, useState, useEffect } from 'react';

const FoodContext = createContext();

export const useFood = () => useContext(FoodContext);

export const FoodProvider = ({ children }) => {
  const [foods, setFoods] = useState([]);
  const [monetaryDonations, setMonetaryDonations] = useState([]);

  useEffect(() => {
    // Load existing foods from local storage
    try {
      const storedFoods = localStorage.getItem('foodContext');
      if (storedFoods) {
        const parsed = JSON.parse(storedFoods);
        if (Array.isArray(parsed)) {
          setFoods(parsed);
        } else {
          setFoods([]);
          localStorage.setItem('foodContext', JSON.stringify([]));
        }
      }
    } catch (err) {
      console.error("Failed to load foods:", err);
      setFoods([]);
    }

    // Load monetary donations
    try {
      const storedMoney = localStorage.getItem('monetaryDonations');
      if (storedMoney) {
        const parsed = JSON.parse(storedMoney);
        if (Array.isArray(parsed)) {
          setMonetaryDonations(parsed);
        }
      }
    } catch (err) {
      console.error("Failed to load donations:", err);
    }
  }, []);

  const addFood = (newFood) => {
    // Append server timestamp
    const foodWithTime = {
      ...newFood,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'available', // 'available' or 'collected'
      ngoAcceptedBy: null, // ID or Identifier of NGO
      ngoName: null,      // Name of the NGO
      ngoAddress: null,   // Address of the NGO
      acceptedAt: null     // Timestamp of acceptance
    };
    
    setFoods((prevFoods) => {
      const updatedFoods = [foodWithTime, ...prevFoods];
      localStorage.setItem('foodContext', JSON.stringify(updatedFoods));
      return updatedFoods;
    });
  };

  const acceptFoodByNGO = (id, ngoName, ngoId, ngoAddress) => {
    setFoods((prevFoods) => {
      const updatedFoods = prevFoods.map(food => 
        food.id === id ? { 
          ...food, 
          ngoAcceptedBy: ngoId, 
          ngoName: ngoName,
          ngoAddress: ngoAddress,
          acceptedAt: new Date().toISOString() 
        } : food
      );
      localStorage.setItem('foodContext', JSON.stringify(updatedFoods));
      return updatedFoods;
    });
  };

  const rejectFoodByNGO = (id) => {
    setFoods((prevFoods) => {
      const updatedFoods = prevFoods.map(food => 
        food.id === id ? { 
          ...food, 
          ngoAcceptedBy: null, 
          ngoName: null,
          acceptedAt: null 
        } : food
      );
      localStorage.setItem('foodContext', JSON.stringify(updatedFoods));
      return updatedFoods;
    });
  };

  const recordMonetaryDonation = (donation) => {
    const donationWithTime = {
      ...donation,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };

    setMonetaryDonations((prev) => {
      const updated = [donationWithTime, ...prev];
      localStorage.setItem('monetaryDonations', JSON.stringify(updated));
      return updated;
    });
  };

  const markCollected = (id, workerName) => {
    setFoods((prevFoods) => {
      const updatedFoods = prevFoods.map(food => 
        food.id === id ? { 
          ...food, 
          status: 'collected',
          collectedBy: workerName || 'Unknown Worker',
          collectedAt: new Date().toISOString()
        } : food
      );
      localStorage.setItem('foodContext', JSON.stringify(updatedFoods));
      return updatedFoods;
    });
  };

  const clearExpired = () => {
    // Helper functionality if needed to wipe memory
    setFoods((prevFoods) => {
      const updatedFoods = prevFoods.filter(f => f.status !== 'expired');
      localStorage.setItem('foodContext', JSON.stringify(updatedFoods));
      return updatedFoods;
    });
  };

  return (
    <FoodContext.Provider value={{ 
      foods, 
      monetaryDonations, 
      addFood, 
      markCollected, 
      clearExpired, 
      acceptFoodByNGO, 
      rejectFoodByNGO,
      recordMonetaryDonation 
    }}>
      {children}
    </FoodContext.Provider>
  );
};
