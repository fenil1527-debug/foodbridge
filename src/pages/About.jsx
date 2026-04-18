import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Leaf, Globe2, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

export const About = () => {
  return (
    <div className="flex-1 bg-white">
      {/* Hero */}
      <section className="bg-primary-950 py-20 px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About FoodBridge</h1>
          <p className="text-xl text-primary-200">
            We are dedicated to creating a world where no surplus food goes to waste and no person goes hungry.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              FoodBridge was built to solve a critical logistical problem: thousands of kilograms of perfectly good food are thrown away daily, while local communities face severe shortages. We bridge that gap using smart routing and community collaboration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 border-none shadow-lg bg-gray-50">
              <CardContent className="pt-6">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Environmental Impact</h3>
                <p className="text-gray-600">By rescuing surplus food, we drastically reduce methane emissions from landfills, directly combating climate change.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-none shadow-lg bg-gray-50">
              <CardContent className="pt-6">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Globe2 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Community First</h3>
                <p className="text-gray-600">We empower local NGOs by providing them with a steady stream of resources, enabling them to focus entirely on distribution.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-none shadow-lg bg-gray-50">
              <CardContent className="pt-6">
                <div className="w-16 h-16 mx-auto bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">Volunteer Driven</h3>
                <p className="text-gray-600">Our platform relies on the generosity of local individuals who dedicate their time to safely transport food from donors to non-profits.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
