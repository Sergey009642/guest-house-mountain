import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Rooms from '@/components/Rooms';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Room } from '@/types/room';
import { useState, useEffect } from 'react';

export default function Home() {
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
  ];

  return (
    <main className="min-h-screen">
      <Hero />
      <Rooms rooms={mockRooms} loading={false} />
      <About />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}