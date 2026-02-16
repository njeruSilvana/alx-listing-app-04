import axios from "axios";
import { useState, useEffect } from "react";

interface Review {
  id: string;
  author: string;
  comment: string;
  rating: number;
}

interface ReviewSectionProps {
  propertyId: string;
}

const ReviewSection = ({ propertyId }: ReviewSectionProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`/api/reviews/${propertyId}`);
        setReviews(response.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError("Failed to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) fetchReviews();
  }, [propertyId]);

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4">Guest Reviews</h3>

      {loading && <p className="text-gray-500">Loading reviews...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && reviews.length === 0 && (
        <p className="text-gray-500">No reviews yet for this property.</p>
      )}

      {!loading && reviews.map((review) => (
        <div key={review.id} className="border rounded-lg p-4 mb-3 bg-gray-50">
          <div className="flex justify-between items-center">
            <p className="font-semibold">{review.author}</p>
            <p className="text-yellow-500">{"⭐".repeat(review.rating)}</p>
          </div>
          <p className="text-gray-700 mt-2">{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewSection;