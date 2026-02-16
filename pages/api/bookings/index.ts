import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const bookingData = req.body;

    // Basic validation
    const requiredFields = ["firstName", "lastName", "email", "phoneNumber", "cardNumber"];
    for (const field of requiredFields) {
      if (!bookingData[field]) {
        return res.status(400).json({ message: `Missing required field: ${field}` });
      }
    }

    console.log("Booking received:", bookingData);
    return res.status(201).json({
      message: "Booking confirmed!",
      bookingId: `BK-${Date.now()}`,
      booking: bookingData,
    });
  }

  res.status(405).json({ message: "Method not allowed" });
}