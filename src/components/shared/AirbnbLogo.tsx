import { Heart } from "lucide-react"

interface AirbnbLogoProps {
  className?: string
}

export const AirbnbLogo = ({ className = "" }: AirbnbLogoProps) => {
  return (
    <div className={`flex items-center ${className}`}>
      <Heart className="w-8 h-8 text-[#FF5A5F]" fill="currentColor" />
      <span className="ml-2 text-xl font-bold text-[#FF5A5F]">airbnb</span>
    </div>
  )
} 