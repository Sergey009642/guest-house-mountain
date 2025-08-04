"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wifi, Bed, Bath, Star } from 'lucide-react';
import { Room } from '@/types/room';

interface RoomsProps {
  rooms: Room[];
  loading: boolean;
  showBookingButton?: boolean;
}

export default function Rooms({ rooms, loading, showBookingButton = false }: RoomsProps) {
  if (loading) {
    return (
      <section id="rooms" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Accommodations</h2>
            <div className="flex justify-center space-x-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse bg-gray-300 h-64 w-80 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rooms" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Accommodations</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully designed rooms, each offering comfort and tranquility
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {rooms.map((room) => (
            <Card 
              key={room.id} 
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white rounded-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-600 text-white px-3 py-1 text-sm font-semibold">
                    ${room.price}/night
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{room.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{room.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Bed size={16} />
                      <span>{room.beds} beds</span>
                    </div>
                    {room.wifi && (
                      <div className="flex items-center space-x-1">
                        <Wifi size={16} />
                        <span>WiFi</span>
                      </div>
                    )}
                    {room.towels && (
                      <div className="flex items-center space-x-1">
                        <Bath size={16} />
                        <span>Towels</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.slice(0, 3).map((amenity, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-green-100 text-green-700">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-full transition-all duration-300 transform hover:scale-105"
                  onClick={() => {
                    if (showBookingButton) {
                      window.location.href = `/booking?room=${room.id}`;
                    } else {
                      window.location.href = '/rooms';
                    }
                  }}
                >
                  {showBookingButton ? 'Book Now' : 'View Details'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}