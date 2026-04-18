import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Plus, Package, Clock, CheckCircle, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const DonorDashboard = () => {
  const { currentUser } = useAuth();
  const { donations, dataLoading } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: '',
    foodType: 'Cooked Food',
    pickupAddress: '',
    availableUntil: '',
  });

  // Filter donations for current donor
  const myDonations = donations.filter(d => 
    d.donorId === (currentUser ? currentUser.uid : 'mock-donor')
  );

  const stats = {
    total: myDonations.length,
    pending: myDonations.filter(d => d.status === 'Pending').length,
    completed: myDonations.filter(d => d.status === 'Delivered').length,
  };

  const handleAddDonation = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
         toast.success('Donation added! (Mock)');
         setShowAddForm(false);
         setLoading(false);
         return;
      }

      await addDoc(collection(db, 'donations'), {
        ...formData,
        donorId: currentUser.uid,
        status: 'Pending', // Pending -> Accepted -> Collected -> Delivered
        createdAt: serverTimestamp(),
      });
      toast.success('Donation posted successfully!');
      setShowAddForm(false);
      setFormData({
        foodName: '', quantity: '', foodType: 'Cooked Food', pickupAddress: '', availableUntil: '',
      });
    } catch (error) {
      toast.error('Failed to post donation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Donor Dashboard</h1>
          <p className="text-gray-500">Manage your surplus food donations</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="w-4 h-4 mr-2" />
          {showAddForm ? 'Cancel' : 'New Donation'}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center space-x-4">
            <div className="p-3 bg-primary-100 rounded-lg text-primary-600"><Package className="h-6 w-6"/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Donations</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center space-x-4">
            <div className="p-3 bg-yellow-100 rounded-lg text-yellow-600"><Clock className="h-6 w-6"/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Pickup</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg text-green-600"><CheckCircle className="h-6 w-6"/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Successfully Delivered</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.completed}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <Card className="mb-8 border-primary-200 shadow-md">
          <CardHeader>
            <CardTitle>Post a New Donation</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddDonation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Food Name" required value={formData.foodName} onChange={e => setFormData({...formData, foodName: e.target.value})} placeholder="e.g. 50 Sandwiches" />
              <Input label="Quantity (approx)" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} placeholder="e.g. 10 kg or 50 portions" />
              
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Food Type</label>
                <select className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" value={formData.foodType} onChange={e => setFormData({...formData, foodType: e.target.value})}>
                  <option>Cooked Food</option>
                  <option>Raw Produce</option>
                  <option>Packaged Items</option>
                  <option>Bakery</option>
                </select>
              </div>

              <Input label="Available Until" type="datetime-local" required value={formData.availableUntil} onChange={e => setFormData({...formData, availableUntil: e.target.value})} />
              
              <div className="md:col-span-2">
                <Input label="Pickup Address" required value={formData.pickupAddress} onChange={e => setFormData({...formData, pickupAddress: e.target.value})} placeholder="Full address for volunteers" />
              </div>
              
              <div className="md:col-span-2 flex justify-end mt-2">
                <Button type="submit" isLoading={loading}>Submit Donation</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Rewards & Leaderboard */}
      <div className="mb-8">
        <Card className="bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden relative">
          <div className="absolute right-0 top-0 opacity-10 pt-4 pr-4"><Package className="w-32 h-32"/></div>
          <CardContent className="p-8 relative z-10">
            <h2 className="text-lg font-semibold text-primary-100 mb-4">My Impact Rewards</h2>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-5xl font-bold">{stats.completed * 50}</p>
                <p className="text-sm font-medium text-primary-200 mt-2">Total Points Earned</p>
              </div>
              <div className="md:text-right border-l border-primary-500/50 pl-0 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 w-full md:w-auto">
                <p className="text-sm text-primary-200">Current Status</p>
                <p className="text-2xl font-bold mb-1">Star Donor ⭐</p>
                <p className="text-xs text-primary-300">You are in the top 10% of donors this month!</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* History */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">My Donation History</h2>
      {dataLoading ? (
        <div className="py-12 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div></div>
      ) : myDonations.length === 0 ? (
        <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
          No donations found. Click "New Donation" to start!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myDonations.map(donation => (
            <Card key={donation.id} className="relative overflow-hidden group">
              <div className={`absolute top-0 right-0 py-1 px-3 rounded-bl-lg text-xs font-bold text-white ${
                donation.status === 'Pending' ? 'bg-yellow-500' :
                donation.status === 'Accepted' ? 'bg-blue-500' :
                donation.status === 'Collected' ? 'bg-indigo-500' :
                'bg-green-500'
              }`}>
                {donation.status}
              </div>
              <CardContent className="p-5 pt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{donation.foodName}</h3>
                <p className="text-sm text-gray-500 mb-4">{donation.foodType} • {donation.quantity}</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center mt-1"><MapPin className="w-4 h-4 mr-2 text-gray-400 shrink-0"/> {donation.pickupAddress}</div>
                  <div className="flex items-center"><Clock className="w-4 h-4 mr-2 text-gray-400 shrink-0"/> Available until: {new Date(donation.availableUntil).toLocaleString()}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
