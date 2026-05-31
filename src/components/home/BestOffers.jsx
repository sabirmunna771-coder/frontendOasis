import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import offer1 from '../../assets/images/room2.jpeg';
import offer2 from '../../assets/images/room3.jpeg';
import offer3 from '../../assets/images/room4.jpeg';

// 1. Set up your dummy data with reliable image URLs
const dummyOffersData = [
  {
    id: "honeymoon-package",
    title: "Honeymoon Special",
    description: "Experience the ultimate relaxation with our premium desert packages.",
    discount: "20% OFF",
    image: offer1,
    price: 350
  },
  {
    id: "family-getaway",
    title: "Family Weekend Getaway",
    description: "Wake up to breathtaking views in our exclusive wooden chalets.",
    discount: "15% OFF",
    image: offer2,
    price: 480
  },
  {
    id: "long-stay",
    title: "Extended Stay Offer",
    description: "Unwind and rejuvenate with our award-winning spa services.",
    discount: "30% OFF",
    image: offer3,
    price: 1200
  }
];

export default function BestOffers() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8">Special Offers</h2>

      {/* 2. Map through the dummy data */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {dummyOffersData.map((offer) => (
          <div key={offer.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">

            {/* Image Container - Fixed height so they all match perfectly! */}
            <div className="w-full h-64 overflow-hidden">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content Container */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
              <p className="text-gray-600 mb-4 flex-grow">{offer.description}</p>

              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                <div>
                  <span className="text-2xl font-bold text-green-700">Rs. {offer.price}</span>
                  <span className="text-sm text-gray-500">/night</span>
                </div>
                <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors">
                  View Details
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}