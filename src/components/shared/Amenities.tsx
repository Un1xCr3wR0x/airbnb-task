import { 
  Waves, 
  Building, 
  Users, 
  ChefHat, 
  Wifi, 
  Home, 
  Car, 
  Shield 
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface Amenity {
  icon: React.ReactNode
  name: string
}

interface AmenitiesProps {
  amenities: Amenity[]
  totalCount: number
}

export const Amenities = ({ amenities, totalCount }: AmenitiesProps) => {
  return (
    <div className="mb-6 sm:mb-8">
      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-6">What this place offers</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
        {amenities.map((amenity, index) => (
          <div key={index} className="flex items-center gap-2 sm:gap-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0">
              {amenity.icon}
            </div>
            <span className="text-sm sm:text-base">{amenity.name}</span>
          </div>
        ))}
      </div>
      <Button variant="outline" className="mt-3 sm:mt-6 bg-transparent text-sm sm:text-base">
        Show all {totalCount} amenities
      </Button>
    </div>
  )
} 