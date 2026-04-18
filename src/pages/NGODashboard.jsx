import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Clock, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '../firebase/config';
import { doc, updateDoc } from 'firebase/firestore';

export const NGODashboard = () => {
  const { currentUser } = useAuth();
  const { donations, dataLoading } = useData();
  const [loadingId, setLoadingId] = useState(null);

  const pendingDonations = donations.filter(d => d.status === 'Pending');
  const myAcceptedDonations = donations.filter(d => d.status === 'Accepted' && d.acceptedBy === (currentUser ? currentUser.uid : 'mock-user'));

  const handleAccept = async (donationId) => {
    try {
      setLoadingId(donationId);
      if (import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
         toast.success('Donation accepted! (Mock)');
         setLoadingId(null);
         return;
      }

      const donationRef = doc(db, 'donations', donationId);
      await updateDoc(donationRef, {
        status: 'Accepted',
        acceptedBy: currentUser.uid
      });
      toast.success('Donation accepted!');
    } catch (error) {
      toast.error('Failed to accept donation');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">NGO Dashboard</h1>
        <p className="text-gray-500">Find surplus food and claim it for your organization</p>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-2">Available for Pickup (Nearby)</h2>
        {dataLoading ? (
          <div className="py-8 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div></div>
        ) : pendingDonations.length === 0 ? (
          <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
            No pending donations available at the moment. Check back later!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingDonations.map(donation => (
              <Card key={donation.id} className="relative overflow-hidden group">
                <CardContent className="p-5 pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{donation.foodName}</h3>
                  <p className="text-sm text-gray-500 mb-4">{donation.foodType} • {donation.quantity}</p>
                  <div className="space-y-2 text-sm text-gray-600 mb-6">
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-gray-400 shrink-0"/> {donation.pickupAddress}</div>
                    <div className="flex items-center text-red-500 font-medium">
                      <Clock className="w-4 h-4 mr-2 shrink-0"/> Expires: {new Date(donation.availableUntil).toLocaleString()}
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={() => handleAccept(donation.id)}
                    isLoading={loadingId === donation.id}
                  >
                    Accept Donation
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b pb-2">Your Accepted Claims</h2>
        {myAcceptedDonations.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-500">
            You haven't accepted any donations yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myAcceptedDonations.map(donation => (
              <Card key={donation.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{donation.foodName}</h3>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">Waiting for Volunteer</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{donation.foodType} • {donation.quantity}</p>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-gray-400 shrink-0"/> {donation.pickupAddress}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
