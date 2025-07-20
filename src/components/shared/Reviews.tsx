import { Star, Search, MessageCircle, MapPin, CheckCircle } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ReviewRating {
  category: string
  rating: number
  icon: React.ReactNode
}

interface Review {
  author: string
  avatarFallback: string
  location: string
  date: string
  stayDuration: string
  content: string
  rating: number
}

interface ReviewsProps {
  overallRating: number
  totalReviews: number
  ratings: ReviewRating[]
  reviews: Review[]
}

export const Reviews = ({ overallRating, totalReviews, ratings, reviews }: ReviewsProps) => {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6 lg:gap-8 mb-4 sm:mb-8">
        <div className="col-span-2 sm:col-span-1">
          <h4 className="font-medium mb-2 text-sm sm:text-base">Overall rating</h4>
          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2">
                <span className="text-xs sm:text-sm w-2">{rating}</span>
                <div className="flex-1 h-1 bg-gray-200 rounded">
                  <div
                    className="h-full bg-black rounded"
                    style={{ width: rating === 5 ? "90%" : rating === 4 ? "8%" : "2%" }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {ratings.map((rating, index) => (
          <div key={index} className="text-center">
            <h4 className="font-medium mb-2 text-xs sm:text-sm">{rating.category}</h4>
            <div className="text-lg sm:text-2xl font-semibold">{rating.rating}</div>
            <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mt-2 bg-gray-100 rounded-full flex items-center justify-center">
              {rating.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mb-6">
        {reviews.map((review, index) => (
          <div key={index}>
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                <AvatarFallback className="text-xs sm:text-sm">{review.avatarFallback}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm sm:text-base">{review.author}</p>
                <p className="text-xs sm:text-sm text-gray-600">{review.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 mb-2 flex-wrap">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current text-black" />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-gray-600">{review.date}</span>
              <span className="text-xs sm:text-sm text-gray-600">· {review.stayDuration}</span>
            </div>
            <p className="text-xs sm:text-sm">{review.content}</p>
            <button className="text-xs sm:text-sm font-medium underline mt-1 sm:mt-2">Show more</button>
          </div>
        ))}
      </div>
    </div>
  )
} 