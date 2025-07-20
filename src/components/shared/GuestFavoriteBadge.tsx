import { Heart, Star } from "lucide-react";

interface GuestFavoriteBadgeProps {
  rating: number;
  reviewCount: number;
}

export const GuestFavoriteBadge = ({
  rating,
  reviewCount,
}: GuestFavoriteBadgeProps) => {
  return (
    <div className="flex items-center justify-between mb-8 border border-gray-300 rounded-lg px-4 py-2 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div>
            <img
              src="./guest-favorite.png"
              alt="Guest Favorite"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-600">
          <span className="text-md font-bold">
            One of the most loved homes on Airbnb, according to guests
          </span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <span className="text-lg font-semibold">{rating}</span>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current text-black" />
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-lg font-semibold">{reviewCount}</span>
          <span className="text-sm text-gray-600 underline cursor-pointer">
            Reviews
          </span>
        </div>
      </div>
    </div>
  );
};
