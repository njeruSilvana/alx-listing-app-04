import { NextApiRequest, NextApiResponse } from "next";

const reviewsData: Record<string, object[]> = {
  "1": [
    { id: "r1", author: "Sarah M.", comment: "Absolutely stunning property! The beach access was incredible.", rating: 5 },
    { id: "r2", author: "James K.", comment: "Clean, spacious and exactly as described. Would book again!", rating: 5 },
    { id: "r3", author: "Priya N.", comment: "Great location, beautiful views. Host was very responsive.", rating: 4 },
  ],
  "2": [
    { id: "r4", author: "Tom H.", comment: "Perfect mountain getaway. The hot tub was a bonus!", rating: 5 },
    { id: "r5", author: "Linda W.", comment: "Cozy and warm — exactly what we needed for our ski trip.", rating: 5 },
  ],
  "3": [
    { id: "r6", author: "Marcus J.", comment: "Prime location, great amenities. Very modern and clean.", rating: 4 },
    { id: "r7", author: "Aisha B.", comment: "Loved the rooftop access. Perfect for exploring the city.", rating: 5 },
  ],
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const reviews = reviewsData[id as string] || [];
  res.status(200).json(reviews);
}