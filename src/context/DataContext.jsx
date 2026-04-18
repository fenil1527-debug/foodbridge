import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [donations, setDonations] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    // Listen to donations collection
    // Note: ensure we only listen if not mock_project
    if (import.meta.env.VITE_FIREBASE_PROJECT_ID && import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'mock_project') {
      const donationsQ = query(collection(db, 'donations'), orderBy('createdAt', 'desc'));
      const unsubscribeDonations = onSnapshot(donationsQ, (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setDonations(data);
      }, (error) => {
        console.error("Error fetching donations:", error);
      });

      const deliveriesQ = query(collection(db, 'deliveries'));
      const unsubscribeDeliveries = onSnapshot(deliveriesQ, (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setDeliveries(data);
      }, (error) => {
        console.error("Error fetching deliveries:", error);
      });

      setDataLoading(false);

      return () => {
        unsubscribeDonations();
        unsubscribeDeliveries();
      };
    } else {
      // Mock Data for UI dev before Firebase connected
      setDonations([
        {
          id: '1', foodName: 'Tomatoes & Lettuce', quantity: '5kg', 
          foodType: 'Produce', pickupAddress: '123 Market St', 
          availableUntil: new Date(Date.now() + 86400000).toISOString(),
          donorId: 'mock-donor', status: 'Pending', createdAt: new Date().toISOString()
        }
      ]);
      setDataLoading(false);
    }
  }, []);

  const value = {
    donations,
    deliveries,
    dataLoading
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
