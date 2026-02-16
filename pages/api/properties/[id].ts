import { NextApiRequest, NextApiResponse } from "next";

const properties: Record<string, object> = {
  "1": {
    id: "1",
    name: "Villa Arrecife Beach House",
    price: 7500,
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
    location: "Malibu, CA",
    rating: 4.76,
    reviews: 345,
    description: "A stunning beachfront villa with breathtaking ocean views and private pool access.",
    amenities: ["WiFi", "Pool", "Parking", "Air Conditioning", "Kitchen"],
  },
  "2": {
    id: "2",
    name: "Mountain Retreat Lodge",
    price: 4500,
    bookingFee: 50,
    totalNights: 3,
    startDate: "10 September 2024",
    image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800",
    location: "Aspen, CO",
    rating: 4.85,
    reviews: 210,
    description: "A cozy mountain lodge with panoramic views, perfect for skiing and hiking.",
    amenities: ["WiFi", "Fireplace", "Hot Tub", "Ski Storage", "Heating"],
  },
  "3": {
    id: "3",
    name: "Downtown City Loft",
    price: 3200,
    bookingFee: 40,
    totalNights: 3,
    startDate: "15 October 2024",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    location: "New York, NY",
    rating: 4.60,
    reviews: 189,
    description: "A modern city loft in the heart of Manhattan, steps from top restaurants and attractions.",
    amenities: ["WiFi", "Gym", "Concierge", "Rooftop Access", "City Views"],
  },
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const property = properties[id as string];
  if (!property) {
    return res.status(404).json({ message: "Property not found" });
  }
  res.status(200).json(property);
}