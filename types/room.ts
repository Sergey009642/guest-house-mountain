export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  amenities: string[];
  beds: string;
  wifi: boolean;
  towels: boolean;
}