import { useState } from "react";
import axios from "axios";
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const bookingDetails = {
    propertyName: "Villa Arrecife Beach House",
    price: 7500,
    bookingFee: 65,
    totalNights: 3,
    startDate: "24 August 2024",
  };

  const handleBookingSubmit = async (formData: object) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post("/api/bookings", { ...formData, ...bookingDetails });
      setSuccess(true);
    } catch (err) {
      setError("Failed to submit booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center p-8 bg-green-50 rounded-xl shadow">
          <h2 className="text-3xl font-bold text-green-600">Booking Confirmed! 🎉</h2>
          <p className="text-gray-600 mt-2">Thank you for booking {bookingDetails.propertyName}.</p>
          <p className="text-gray-500 mt-1">Check-in: {bookingDetails.startDate} · {bookingDetails.totalNights} nights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg">{error}</div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <BookingForm onSubmit={handleBookingSubmit} loading={loading} />
          <CancellationPolicy />
        </div>
        <OrderSummary bookingDetails={bookingDetails} />
      </div>
    </div>
  );
}