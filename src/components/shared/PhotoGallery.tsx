import { Grid3X3 } from "lucide-react"

interface PhotoGalleryProps {
  images: {
    src: string
    alt: string
  }[]
}

export const PhotoGallery = ({ images }: PhotoGalleryProps) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2 mb-4 sm:mb-8 rounded-xl overflow-hidden">
      {/* Left side - Main large image taking 2 columns */}
      <div className="col-span-2 row-span-2">
        <img
          src={images[0]?.src || "https://placehold.co/600x400/87CEEB/FFFFFF?text=Pool+with+Sea+View"}
          alt={images[0]?.alt || "Pool with sea view"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Top row, first image */}
      <div>
        <img
          src={images[1]?.src || "https://placehold.co/300x190/F5F5DC/000000?text=Bedroom"}
          alt={images[1]?.alt || "Bedroom"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Top row, second image */}
      <div>
        <img
          src={images[2]?.src || "https://placehold.co/300x190/4682B4/FFFFFF?text=Bedroom+with+Curtains"}
          alt={images[2]?.alt || "Bedroom with blue curtains"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Bottom row, first image */}
      <div>
        <img
          src={images[3]?.src || "https://placehold.co/300x190/DDA0DD/000000?text=Twin+Beds"}
          alt={images[3]?.alt || "Twin beds"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Bottom row, second image with button */}
      <div className="relative">
        <img
          src={images[4]?.src || "https://placehold.co/300x190/98FB98/000000?text=Living+Room"}
          alt={images[4]?.alt || "Living room"}
          className="w-full h-full object-cover"
        />
        <button className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 bg-white border border-gray-900 px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2 shadow-sm">
          <Grid3X3 className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="hidden sm:inline">Show all photos</span>
        </button>
      </div>
    </div>
  )
} 