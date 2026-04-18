import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MapPin, Navigation, PackageCheck, Truck, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '../firebase/config';
import { doc, updateDoc } from 'firebase/firestore';

export const VolunteerDashboard = () => {
  const { currentUser } = useAuth();
  const { donations, dataLoading } = useData();
  const [loadingId, setLoadingId] = useState(null);

  // Donations that have been accepted by an NGO but not yet picked up
  const readyForPickup = donations.filter(d => d.status === 'Accepted');
  
  // Deliveries currently assigned to this volunteer
  const myDeliveries = donations.filter(d => 
    (d.status === 'Collected' || d.status === 'Delivered') && 
    d.volunteerId === (currentUser ? currentUser.uid : 'mock-user')
  );

  const activeDeliveries = myDeliveries.filter(d => d.status === 'Collected');
  const completedDeliveries = myDeliveries.filter(d => d.status === 'Delivered');

  const handleClaimDelivery = async (donationId) => {
    try {
      setLoadingId(donationId);
      if (import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
         toast.success('Delivery claimed! (Mock)');
         setLoadingId(null);
         return;
      }

      const donationRef = doc(db, 'donations', donationId);
      await updateDoc(donationRef, {
        status: 'Collected',
        volunteerId: currentUser.uid
      });
      toast.success('Delivery claimed successfully!');
    } catch (error) {
      toast.error('Failed to claim delivery');
    } finally {
      setLoadingId(null);
    }
  };

  const handleCompleteDelivery = async (donationId) => {
    try {
      setLoadingId(donationId);
      if (import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
         toast.success('Delivery completed! (Mock)');
         setLoadingId(null);
         return;
      }

      const donationRef = doc(db, 'donations', donationId);
      await updateDoc(donationRef, {
        status: 'Delivered',
      });
      toast.success('Delivery marked as completed!');
    } catch (error) {
      toast.error('Failed to update delivery');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Volunteer Dashboard</h1>
        <p className="text-gray-500">Manage your active and available deliveries</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column: Available & History */}
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><Navigation className="w-5 h-5 mr-2 text-primary-600"/> Available Pickups</h2>
            {dataLoading ? (
              <div className="py-4 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div></div>
            ) : readyForPickup.length === 0 ? (
              <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
                No active pickups right now.
              </div>
            ) : (
              <div className="space-y-4">
                {readyForPickup.map(donation => (
                  <Card key={donation.id} className="hover:shadow-md transition-shadow cursor-default border-indigo-100">
                    <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <div className="mb-4 sm:mb-0">
                        <h3 className="font-bold text-indigo-900">{donation.foodName}</h3>
                        <p className="text-sm text-gray-500 mt-1">{donation.quantity}</p>
                        <div className="flex items-center text-sm text-gray-600 mt-2">
                          <MapPin className="w-4 h-4 mr-1 text-indigo-400" />
                          {donation.pickupAddress}
                        </div>
                      </div>
                      <Button onClick={() => handleClaimDelivery(donation.id)} isLoading={loadingId === donation.id}>Claim Delivery</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><PackageCheck className="w-5 h-5 mr-2 text-green-600"/> Completed Deliveries</h2>
            {completedDeliveries.length === 0 ? (
              <p className="text-gray-500 text-sm">You haven't completed any deliveries yet.</p>
            ) : (
              <div className="space-y-3">
                {completedDeliveries.map(donation => (
                  <div key={donation.id} className="p-4 bg-green-50 border border-green-100 rounded-lg flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-green-900">{donation.foodName}</h4>
                      <p className="text-xs text-green-700">Delivered successfully</p>
                    </div>
                    <CheckCircle className="text-green-500 w-6 h-6" />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Active Deliveries */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center"><Truck className="w-5 h-5 mr-2 text-blue-600"/> Your Active Deliveries</h2>
          {activeDeliveries.length === 0 ? (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-8 text-center text-blue-800">
              You don't have any active deliveries. Claim one from the available list!
            </div>
          ) : (
            <div className="space-y-6">
              {activeDeliveries.map(donation => (
                <Card key={donation.id} className="border-2 border-blue-200 shadow-md transform hover:-translate-y-1 transition-transform">
                  <div className="bg-blue-500 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider text-center">In Transit</div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{donation.foodName}</h3>
                    <p className="text-gray-600 mb-6">Quantity: {donation.quantity}</p>
                    
                    <div className="space-y-4 mb-6 relative">
                      <div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-gray-200"></div>
                      <div className="flex items-start">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-500 z-10 shrink-0 mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        </div>
                        <div className="ml-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pickup Location</p>
                          <p className="font-medium text-gray-900">{donation.pickupAddress}</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                         <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center border-2 border-gray-300 z-10 shrink-0 mt-0.5">
                        </div>
                        <div className="ml-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Drop-off Destination</p>
                          <p className="font-medium text-gray-900">NGO Partner Location</p>
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg" 
                      onClick={() => handleCompleteDelivery(donation.id)}
                      isLoading={loadingId === donation.id}
                    >
                      <CheckCircle className="mr-2" /> Mark as Delivered
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
