import { Waves, Home, Calendar } from "lucide-react"

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

interface FeaturesProps {
  features: Feature[]
}

export const Features = ({ features }: FeaturesProps) => {
  return (
    <div className="space-y-6 mb-8">
      {features.map((feature, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-6 h-6 mt-1">
            {feature.icon}
          </div>
          <div>
            <p className="font-medium">{feature.title}</p>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
} 