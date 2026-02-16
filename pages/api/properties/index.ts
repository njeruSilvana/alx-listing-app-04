import { NextApiRequest, NextApiResponse } from "next";

const properties = [
  {
    id: "1",
    name: "Villa Arrecife Beach House",
    price: 7500,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
    location: "Malibu, CA",
    rating: 4.76,
    reviews: 345,
  },
  {
    id: "2",
    name: "Mountain Retreat Lodge",
    price: 4500,
    image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800",
    location: "Aspen, CO",
    rating: 4.85,
    reviews: 210,
  },
  {
    id: "3",
    name: "Downtown City Loft",
    price: 3200,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    location: "New York, NY",
    rating: 4.60,
    reviews: 189,
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(properties);
}