"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Rooms from '@/components/Rooms';
import Footer from '@/components/Footer';
import { Room } from '@/types/room';

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      // Wix API integration with your client ID
      const clientId = '5224a4b4-b253-479f-8ee3-a8384cca9ee2';
      
      // Note: Replace this URL with your actual Wix API endpoint
      const response = await fetch(`https://www.wixapis.com/stores/v1/products`, {
        headers: {
          'Authorization': `Bearer ${clientId}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        const transformedRooms = data.products?.map((product: any) => ({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          image: product.media?.mainMedia?.image?.url || '/images/room-placeholder.jpg',
          amenities: product.customTextFields || [],
          beds: product.additionalInfoSections?.[0]?.title || '2',
          wifi: true,
          towels: true,
        })) || [];
        
        setRooms(transformedRooms);
      } else {
        console.log('Using fallback room data');
        setRooms(mockRooms);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
      setRooms(mockRooms);
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <div className="bg-green-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Rooms</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Discover comfort and tranquility in our carefully designed accommodations
            </p>
          </div>
        </div>
        <Rooms rooms={rooms} loading={loading} showBookingButton={true} />
      </div>
      <Footer />
    </div>
  );
}