import { Flag } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface BookingCardProps {
  price: number
  currency: string
  nights: number
  checkIn: string
  checkOut: string
  guests: number
}

export const BookingCard = ({ 
  price, 
  currency, 
  nights, 
  checkIn, 
  checkOut, 
  guests 
}: BookingCardProps) => {
  return (
    <Card className="lg:sticky lg:top-6 p-3 sm:p-6 shadow-lg border border-gray-200">
      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-xl sm:text-2xl font-semibold">{price} {currency}</span>
          <span className="text-gray-600 text-sm sm:text-base">for {nights} {nights === 1 ? 'night' : 'nights'}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-0 border border-gray-300 rounded-lg mb-4">
        <div className="p-2 sm:p-3 border-r border-gray-300">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Check-in</div>
          <div className="text-xs sm:text-sm font-medium">{checkIn}</div>
        </div>
        <div className="p-2 sm:p-3">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Checkout</div>
          <div className="text-xs sm:text-sm font-medium">{checkOut}</div>
        </div>
        <div className="col-span-2 p-2 sm:p-3 border-t border-gray-300">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Guests</div>
          <div className="text-xs sm:text-sm font-medium">{guests} {guests === 1 ? 'guest' : 'guests'}</div>
        </div>
      </div>

      <Button className="w-full bg-[#FF5A5F] hover:bg-[#E04E53] text-white py-2 sm:py-3 mb-4">
        Reserve
      </Button>

      <p className="text-center text-xs sm:text-sm text-gray-600 mb-3 sm:mb-6">You won't be charged yet</p>

      <div className="mt-3 sm:mt-6 pt-3 sm:pt-6 border-t border-gray-200 flex justify-center">
        <button className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 underline">
          <Flag className="w-3 h-3 sm:w-4 sm:h-4" />
          Report this listing
        </button>
      </div>
    </Card>
  )
} 