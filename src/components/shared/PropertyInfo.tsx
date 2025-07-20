import { Share, Heart } from "lucide-react"

interface PropertyInfoProps {
  title: string
  location: string
  details: string
}

export const PropertyInfo = ({ title, location, details }: PropertyInfoProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold mb-1">{title}</h2>
          <p className="text-gray-600">{details}</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Heart className="w-4 h-4 text-[#FF5A5F] fill-current" />
          <span className="text-gray-600">Prices include all fees</span>
        </div>
      </div>
    </div>
  )
} 