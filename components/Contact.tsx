import React from 'react';
import { Banner } from './Shared';
import { MapPin, Mail, Phone } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <Banner title="Contact Us" image="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/03/08103835/IMG_0219-scaled.jpg" />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold text-[#3e3e3e] mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-[#e56417] mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800">Head Office</h4>
                  <p className="text-gray-600">The Exchange Tower<br/>130 King St W, Suite 3680<br/>Toronto, ON M5X 1B1</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="text-[#e56417] mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800">Email</h4>
                  <a href="mailto:gferron@ptxmetals.com" className="text-gray-600 hover:text-[#e56417]">gferron@ptxmetals.com</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="text-[#e56417] mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800">Phone</h4>
                  <p className="text-gray-600">+1-416-270-5042</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-xl font-bold text-[#3e3e3e] mb-4">Send us a Message</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#e56417]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#e56417]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#e56417]"></textarea>
              </div>
              <button className="bg-[#e56417] text-white px-6 py-2 uppercase font-bold text-sm hover:bg-[#c9530f] transition-colors w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};