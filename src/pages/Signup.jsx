import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import toast from 'react-hot-toast';
import { HeartHandshake } from 'lucide-react';

export const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'Donor'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // Check for mock firestore in missing config environment
      if (import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID) {
         navigate(`/${formData.role.toLowerCase()}-dashboard`);
         toast.success('Account created successfully! (Mock)');
         setLoading(false);
         return;
      }

      await signup(formData.email, formData.password, {
        name: formData.name,
        phone: formData.phone,
        role: formData.role
      });
      toast.success('Account created successfully!');
      navigate(`/${formData.role.toLowerCase()}-dashboard`);
    } catch (error) {
      toast.error(error.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 bg-primary-50 w-12 h-12 rounded-full flex items-center justify-center">
            <HeartHandshake className="h-6 w-6 text-primary-600" />
          </div>
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <p className="text-sm text-gray-500 mt-2">Join FoodBridge and make an impact</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
            <Input
              type="email"
              label="Email Address"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
            <Input
              type="tel"
              label="Phone Number"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
            />
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Donor">Donor (Restaurant/Individual)</option>
                <option value="NGO">NGO (Receiving food)</option>
                <option value="Volunteer">Volunteer (Delivery helpers)</option>
                <option value="Admin">Admin (Platform Staff)</option>
              </select>
            </div>
            <Input
              type="password"
              label="Password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              minLength={6}
            />
            
            <Button type="submit" className="w-full mt-6" isLoading={loading}>
              Sign Up
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-500">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
