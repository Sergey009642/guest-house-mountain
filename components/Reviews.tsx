"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: 'Absolutely wonderful stay! The views are breathtaking and the hospitality is exceptional. Will definitely be back.',
    date: 'March 2024'
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'Perfect getaway from the city. The rooms are spotless and the peaceful atmosphere is exactly what we needed.',
    date: 'February 2024'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    rating: 5,
    text: 'The guest house exceeded all expectations. Beautiful location, comfortable rooms, and the owners are incredibly welcoming.',
    date: 'January 2024'
  }
];

export default function Reviews() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What Our Guests Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Read reviews from our happy guests who have experienced our hospitality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reviews.map((review) => (
            <Card key={review.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gray-50">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{review.text}"
                </p>
                
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-800">{review.name}</div>
                  <div className="text-sm text-gray-500">{review.date}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}