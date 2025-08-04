"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, Mail, Phone, User, CreditCard, Check } from 'lucide-react';
import { Room } from '@/types/room';

interface BookingFormProps {
  selectedRoom: Room | null;
  rooms: Room[];
  loading: boolean;
}

interface BookingData {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export default function BookingForm({ selectedRoom, rooms, loading }: BookingFormProps) {
  const [bookingData, setBookingData] = useState<BookingData>({
    roomId: selectedRoom?.id || '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [errors, setErrors] = useState<Partial<BookingData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingData> = {};

    if (!bookingData.roomId) newErrors.roomId = 'Please select a room';
    if (!bookingData.checkIn) newErrors.checkIn = 'Check-in date is required';
    if (!bookingData.checkOut) newErrors.checkOut = 'Check-out date is required';
    if (!bookingData.guests) newErrors.guests = 'Number of guests is required';
    if (!bookingData.firstName) newErrors.firstName = 'First name is required';
    if (!bookingData.lastName) newErrors.lastName = 'Last name is required';
    if (!bookingData.email) newErrors.email = 'Email is required';
    if (!bookingData.phone) newErrors.phone = 'Phone number is required';

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (bookingData.email && !emailRegex.test(bookingData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Validate dates
    if (bookingData.checkIn && bookingData.checkOut) {
      const checkInDate = new Date(bookingData.checkIn);
      const checkOutDate = new Date(bookingData.checkOut);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (checkInDate < today) {
        newErrors.checkIn = 'Check-in date cannot be in the past';
      }
      if (checkOutDate <= checkInDate) {
        newErrors.checkOut = 'Check-out date must be after check-in date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = (): number => {
    if (!bookingData.roomId || !bookingData.checkIn || !bookingData.checkOut) return 0;

    const room = rooms.find(r => r.id === bookingData.roomId);
    if (!room) return 0;

    const checkInDate = new Date(bookingData.checkIn);
    const checkOutDate = new Date(bookingData.checkOut);
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

    return nights > 0 ? nights * room.price : 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would typically send the booking data to your backend
      console.log('Booking submitted:', bookingData);
      
      setBookingComplete(true);
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof BookingData, value: string) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (loading) {
    return (
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-8">
              <div className="h-8 bg-gray-300 rounded w-1/3"></div>
              <div className="h-64 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (bookingComplete) {
    return (
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-12">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Booking Confirmed!</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Thank you for your reservation. We've sent a confirmation email to {bookingData.email}.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Booking Details</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Room:</strong> {rooms.find(r => r.id === bookingData.roomId)?.name}</p>
                    <p><strong>Check-in:</strong> {new Date(bookingData.checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> {new Date(bookingData.checkOut).toLocaleDateString()}</p>
                    <p><strong>Guests:</strong> {bookingData.guests}</p>
                    <p><strong>Total:</strong> ${calculateTotal()}</p>
                  </div>
                </div>
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Return to Home
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  const selectedRoomData = rooms.find(r => r.id === bookingData.roomId);
  const total = calculateTotal();
  const nights = bookingData.checkIn && bookingData.checkOut ? 
    Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 0;

  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-800">Complete Your Booking</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Room Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="room">Select Room</Label>
                      <Select 
                        value={bookingData.roomId} 
                        onValueChange={(value) => handleInputChange('roomId', value)}
                      >
                        <SelectTrigger className={errors.roomId ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Choose a room" />
                        </SelectTrigger>
                        <SelectContent>
                          {rooms.map((room) => (
                            <SelectItem key={room.id} value={room.id}>
                              {room.name} - ${room.price}/night
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.roomId && <p className="text-red-500 text-sm">{errors.roomId}</p>}
                    </div>

                    {/* Dates and Guests */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="checkIn">Check-in Date</Label>
                        <Input
                          id="checkIn"
                          type="date"
                          value={bookingData.checkIn}
                          onChange={(e) => handleInputChange('checkIn', e.target.value)}
                          className={errors.checkIn ? 'border-red-500' : ''}
                          min={new Date().toISOString().split('T')[0]}
                        />
                        {errors.checkIn && <p className="text-red-500 text-sm">{errors.checkIn}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="checkOut">Check-out Date</Label>
                        <Input
                          id="checkOut"
                          type="date"
                          value={bookingData.checkOut}
                          onChange={(e) => handleInputChange('checkOut', e.target.value)}
                          className={errors.checkOut ? 'border-red-500' : ''}
                          min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                        />
                        {errors.checkOut && <p className="text-red-500 text-sm">{errors.checkOut}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guests">Guests</Label>
                        <Select 
                          value={bookingData.guests} 
                          onValueChange={(value) => handleInputChange('guests', value)}
                        >
                          <SelectTrigger className={errors.guests ? 'border-red-500' : ''}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} Guest{num > 1 ? 's' : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.guests && <p className="text-red-500 text-sm">{errors.guests}</p>}
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Personal Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={bookingData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className={errors.firstName ? 'border-red-500' : ''}
                            placeholder="Enter your first name"
                          />
                          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={bookingData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className={errors.lastName ? 'border-red-500' : ''}
                            placeholder="Enter your last name"
                          />
                          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={bookingData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className={errors.email ? 'border-red-500' : ''}
                            placeholder="your@email.com"
                          />
                          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={bookingData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className={errors.phone ? 'border-red-500' : ''}
                            placeholder="+1 (555) 123-4567"
                          />
                          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div className="space-y-2">
                      <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                      <Textarea
                        id="specialRequests"
                        value={bookingData.specialRequests}
                        onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                        placeholder="Any special requests or dietary requirements..."
                        rows={3}
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 text-lg"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Processing Booking...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <CreditCard className="w-5 h-5 mr-2" />
                          Complete Booking
                        </div>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-xl sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800">Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {selectedRoomData ? (
                    <div className="space-y-4">
                      <div className="relative">
                        <img
                          src={selectedRoomData.image}
                          alt={selectedRoomData.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-green-600">
                          ${selectedRoomData.price}/night
                        </Badge>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{selectedRoomData.name}</h3>
                        <p className="text-sm text-gray-600">{selectedRoomData.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {selectedRoomData.amenities.slice(0, 3).map((amenity, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-500">Please select a room to see details</p>
                  )}

                  {bookingData.checkIn && bookingData.checkOut && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Check-in:</span>
                          <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Check-out:</span>
                          <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nights:</span>
                          <span>{nights}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Guests:</span>
                          <span>{bookingData.guests}</span>
                        </div>
                        {selectedRoomData && (
                          <div className="flex justify-between">
                            <span>Rate:</span>
                            <span>${selectedRoomData.price} × {nights} nights</span>
                          </div>
                        )}
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total:</span>
                          <span className="text-green-600">${total}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}