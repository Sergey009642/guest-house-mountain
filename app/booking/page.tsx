"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import BookingForm from '@/components/BookingForm';
import Footer from '@/components/Footer';
import { Room } from '@/types/room';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get('room');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);

  const mockRooms: Room[] = [
    {
      id: '1',
      name: 'Mountain View Suite',
      description: 'Spacious room with breathtaking mountain views and modern amenities.',
      price: 120,
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Mountain View', 'Private Balcony', 'Mini Fridge'],
      beds: '2',
      wifi: true,
      towels: true,
    },
    {
      id: '2',
      name: 'Garden Retreat',
      description: 'Cozy room overlooking our beautiful garden with peaceful atmosphere.',
      price: 95,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Garden View', 'Reading Nook', 'Tea Station'],
      beds: '1',
      wifi: true,
      towels: true,
    },
    {
      id: '3',
      name: 'Rustic Charm Room',
      description: 'Traditional room with rustic decor and modern comfort.',
      price: 85,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Wooden Interior', 'Fireplace', 'Traditional Decor'],
      beds: '2',
      wifi: true,
      towels: true,
    },
    {
      id: '4',
      name: 'Luxury Forest Suite',
      description: 'Premium suite with forest views and luxury amenities.',
      price: 180,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Forest View', 'Jacuzzi', 'Premium Bedding'],
      beds: '2',
      wifi: true,
      towels: true,
    },
  ];

  useEffect(() => {
    if (roomId) {
      const room = mockRooms.find(r => r.id === roomId);
      setSelectedRoom(room || null);
    }
    setLoading(false);
  }, [roomId]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <div className="bg-green-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Your Stay</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Complete your reservation and secure your perfect getaway
            </p>
          </div>
        </div>
        <BookingForm selectedRoom={selectedRoom} rooms={mockRooms} loading={loading} />
      </div>
      <Footer />
    </div>
  );
}