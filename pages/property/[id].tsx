import { useRouter } from "next/router";
import axios from "axios";
import { useState, useEffect } from "react";
import Link from "next/link";
import ReviewSection from "@/components/property/ReviewSection";

interface Property {
  id: string;
  name: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
  image: string;
  location: string;
  rating: number;
  reviews: number;
  description: string;
  amenities: string[];
}

export default function PropertyDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      try {
        const response = await axios.get(`/api/properties/${id}`);
        setProperty(response.data);
      } catch (err) {
        console.error("Error fetching property details:", err);
        setError("Property not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading property details...</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-red-500">{error || "Property not found"}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-72 object-cover rounded-xl"
        onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/800x400")}
      />
      <div className="mt-6">
        <div className="flex justify-between items-start">
          <h1 className="text-3xl font-bold">{property.name}</h1>
          <span className="text-lg font-semibold">⭐ {property.rating}</span>
        </div>
        <p className="text-gray-500 mt-1">{property.location} · {property.reviews} reviews</p>
        <p className="text-2xl font-semibold mt-3">
          ${property.price.toLocaleString()} <span className="text-base font-normal text-gray-500">/ night</span>
        </p>
        <p className="mt-4 text-gray-700 leading-relaxed">{property.description}</p>

        <h3 className="font-semibold text-xl mt-6 mb-2">Amenities</h3>
        <div className="flex flex-wrap gap-2">
          {property.amenities.map((amenity) => (
            <span key={amenity} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
              {amenity}
            </span>
          ))}
        </div>

        {/* Book Now button linking to booking page */}
        <Link href={`/booking?propertyId=${property.id}`}>
          <button className="mt-8 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg w-full transition">
            Book Now — ${property.price.toLocaleString()} / night
          </button>
        </Link>

        {/* Reviews Section */}
        <ReviewSection propertyId={property.id} />
      </div>
    </div>
  );
}