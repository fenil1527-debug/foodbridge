import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { HeartHandshake, Utensils, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export const Home = () => {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-32 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900 to-primary-950 opacity-90 z-0"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary-800 text-primary-200 text-sm font-medium mb-6">
            Join the Food Waste Reduction Movement
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Bridge the Gap Between <span className="text-primary-400">Surplus</span> and <span className="text-primary-400">Need</span>
          </h1>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            FoodBridge connects restaurants, events, and households with NGOs and volunteers to instantly redistribute surplus food to those facing shortages.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/signup">
              <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto shadow-xl shadow-primary-500/20">
                Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white px-4 flex-1">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How FoodBridge Works</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Our platform provides a seamless ecosystem for food donation and redistribution through four dedicated roles.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Utensils, title: "Donors", desc: "Restaurants and individuals can easily list surplus food with real-time expiry alerts." },
              { icon: ShieldCheck, title: "NGOs", desc: "Verified organizations can browse nearby donations and claim them for their beneficiaries." },
              { icon: Truck, title: "Volunteers", desc: "Drivers and helpers receive optimized delivery routes to transport food efficiently." },
              { icon: HeartHandshake, title: "Impact", desc: "Track meals saved, CO2 reduced, and see your community impact on the leaderboard." },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
