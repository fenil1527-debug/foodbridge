import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { MapPin, Mail, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setLoading(false);
      e.target.reset();
    }, 1000);
  };

  return (
    <div className="flex-1 bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600">Have questions about joining our network? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start space-x-6">
                <div className="bg-primary-100 p-4 rounded-full">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Headquarters</h3>
                  <p className="text-gray-600 mt-2">123 Impact Avenue<br/>Innovation District<br/>Tech City, TC 10001</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start space-x-6">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Email Us</h3>
                  <p className="text-gray-600 mt-2">hello@foodbridge.org<br/>support@foodbridge.org</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 flex items-start space-x-6">
                <div className="bg-green-100 p-4 rounded-full">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Call Us</h3>
                  <p className="text-gray-600 mt-2">Mon-Fri from 9am to 6pm.<br/>+1 (555) 123-4567</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="shadow-lg border-primary-100">
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Your Name" required placeholder="John Doe" />
                <Input label="Email Address" type="email" required placeholder="john@company.com" />
                
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    required 
                    className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-[120px]"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <Button type="submit" className="w-full mt-4" isLoading={loading}>
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
