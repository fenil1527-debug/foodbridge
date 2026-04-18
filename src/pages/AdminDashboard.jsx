import React from 'react';
import { useData } from '../context/DataContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { BarChart, Users, HeartHandshake, ShieldAlert } from 'lucide-react';

export const AdminDashboard = () => {
  const { donations, dataLoading } = useData();

  if (dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const stats = {
    totalDonations: donations.length,
    delivered: donations.filter(d => d.status === 'Delivered').length,
    pending: donations.filter(d => d.status === 'Pending').length,
    inTransit: donations.filter(d => d.status === 'Collected').length,
  };

  const calculateImpactInfo = () => {
    const kgsSaved = stats.delivered * 10; // Simplified estimation for UI demo
    const mealsProvided = stats.delivered * 25; // Estimate
    return { kgsSaved, mealsProvided };
  };
  const impact = calculateImpactInfo();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
        <p className="text-gray-500">Platform statistics and system health</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Total Donations', value: stats.totalDonations, icon: HeartHandshake, color: 'text-primary-600', bg: 'bg-primary-100' },
          { title: 'Meals Provided', value: impact.mealsProvided, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
          { title: 'KGs Saved', value: impact.kgsSaved, icon: BarChart, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'Urgent Pending', value: stats.pending, icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-100' },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className={`p-3 ${stat.bg} ${stat.color} rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Platform Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {donations.slice(0, 5).map(donation => (
                <div key={donation.id} className="flex justify-between items-center py-2 border-b last:border-0 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">{donation.foodName}</p>
                    <p className="text-gray-500">{donation.quantity}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full font-medium text-xs ${
                    donation.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    donation.status === 'Accepted' ? 'bg-blue-100 text-blue-800' :
                    donation.status === 'Collected' ? 'bg-indigo-100 text-indigo-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {donation.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-left bg-gray-50 hover:bg-gray-100 h-12">
              <Users className="w-5 h-5 mr-3 text-gray-500" /> View User Directory
            </Button>
            <Button variant="outline" className="w-full justify-start text-left bg-gray-50 hover:bg-gray-100 h-12">
              <BarChart className="w-5 h-5 mr-3 text-gray-500" /> Export Analytics Report
            </Button>
            <Button variant="outline" className="w-full justify-start text-left bg-gray-50 hover:bg-gray-100 h-12 border-red-200 text-red-600 hover:text-red-700">
              <ShieldAlert className="w-5 h-5 mr-3 text-red-500" /> Review Reported Accounts
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
