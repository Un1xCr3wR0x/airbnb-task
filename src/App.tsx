import { Share, Heart, Waves, Home, Calendar, Building, Users, ChefHat, Wifi, Car, Shield, Search, MessageCircle, MapPin, CheckCircle, Star } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/shared/Header"
import { PhotoGallery } from "@/components/shared/PhotoGallery"
import { PropertyInfo } from "@/components/shared/PropertyInfo"
import { GuestFavoriteBadge } from "@/components/shared/GuestFavoriteBadge"
import { HostInfo } from "@/components/shared/HostInfo"
import { Features } from "@/components/shared/Features"
import { Amenities } from "@/components/shared/Amenities"
import { BookingCard } from "@/components/shared/BookingCard"
import { Reviews } from "@/components/shared/Reviews"
import { HostProfile } from "@/components/shared/HostProfile"
import { Footer } from "@/components/shared/Footer"

const images = [
  { src: "https://placehold.co/600x400/87CEEB/FFFFFF", alt: "Pool with sea view" },
  { src: "https://placehold.co/300x190/87CEEB/FFFFFF", alt: "Bedroom" },
  { src: "https://placehold.co/300x190/87CEEB/FFFFFF", alt: "Bedroom with blue curtains" },
  { src: "https://placehold.co/300x190/87CEEB/FFFFFF", alt: "Twin beds" },
  { src: "https://placehold.co/300x190/87CEEB/FFFFFF", alt: "Living room" },
]

const features = [
  {
    icon: <Waves className="w-6 h-6" />,
    title: "Dive right in",
    description: "This is one of the few places in the area with a pool."
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: "Self check-in",
    description: "You can check in with the building staff."
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Free cancellation before Sep 4",
    description: "Get a full refund if you change your mind."
  }
]

const amenities = [
  { icon: <Waves className="w-6 h-6" />, name: "Sea view" },
  { icon: <Building className="w-6 h-6" />, name: "Resort view" },
  { icon: <Users className="w-6 h-6" />, name: "Shared beach access" },
  { icon: <ChefHat className="w-6 h-6" />, name: "Kitchen" },
  { icon: <Wifi className="w-6 h-6" />, name: "Wifi" },
  { icon: <Home className="w-6 h-6" />, name: "Dedicated workspace" },
  { icon: <Car className="w-6 h-6" />, name: "Free parking on premises" },
  { icon: <Waves className="w-6 h-6" />, name: "Shared indoor pool - available all year, open specific hours, infinity" },
  { icon: <Users className="w-6 h-6" />, name: "Pets allowed" },
  { icon: <Shield className="w-6 h-6" />, name: "Carbon monoxide alarm" },
]

const reviewRatings = [
  { category: "Cleanliness", rating: 4.7, icon: <div className="w-4 h-4 bg-gray-400 rounded"></div> },
  { category: "Accuracy", rating: 4.9, icon: <CheckCircle className="w-4 h-4 text-gray-600" /> },
  { category: "Check-in", rating: 4.8, icon: <Search className="w-4 h-4 text-gray-600" /> },
  { category: "Communication", rating: 4.9, icon: <MessageCircle className="w-4 h-4 text-gray-600" /> },
  { category: "Location", rating: 4.6, icon: <MapPin className="w-4 h-4 text-gray-600" /> },
]

const reviews = [
  {
    author: "Lola",
    avatarFallback: "L",
    location: "6 years on Airbnb",
    date: "June 2023",
    stayDuration: "Stayed one night",
    content: "We felt very comfortable in both the apartment and the residence. Everything was spotless, and the facilities were high quality...",
    rating: 5
  },
  {
    author: "Austin",
    avatarFallback: "A",
    location: "Livingstone, Zambia",
    date: "June 2023",
    stayDuration: "Stayed a few nights",
    content: "We had a great stay! The place is just like the photos, is in a quiet area and has a nice pool and beach.",
    rating: 5
  }
]

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-6">
        {/* Title and Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
          <h1 className="text-lg sm:text-2xl font-semibold leading-tight">Luna Blu Sea View</h1>
          <div className="flex items-center gap-1 sm:gap-4">
            <button className="flex items-center gap-1 sm:gap-2 text-sm font-medium underline hover:bg-gray-100 px-2 sm:px-3 py-2 rounded-lg">
              <Share className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 text-sm font-medium underline hover:bg-gray-100 px-2 sm:px-3 py-2 rounded-lg">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Save</span>
            </button>
          </div>
        </div>

        <PhotoGallery images={images} />

        <PropertyInfo
          title="Entire rental unit in Hurghada 2, Egypt"
          location="Hurghada 2, Egypt"
          details="8 guests · 2 bedrooms · 4 beds · 1 bath"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-16">
          {/* Left Content */}
          <div className="lg:col-span-2">
            <GuestFavoriteBadge rating={4.82} reviewCount={62} />

            <HostInfo
              name="Mohamed"
              avatarSrc="https://placehold.co/96x96/FF6B6B/FFFFFF?text=M&font=roboto"
              isSuperhost={true}
              hostingYears={2}
            />

            <Features features={features} />

            <Separator className="my-8" />

            <Amenities amenities={amenities} totalCount={53} />
          </div>

          {/* Right Sidebar - Booking */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <BookingCard
              price={3730}
              currency="LE"
              nights={2}
              checkIn="9/5/2025"
              checkOut="9/7/2025"
              guests={1}
            />
          </div>
        </div>

        <Reviews
          overallRating={4.82}
          totalReviews={62}
          ratings={reviewRatings}
          reviews={reviews}
        />

        <Separator className="my-8" />

        <HostProfile
          name="Mohamed"
          avatarSrc="https://placehold.co/96x96/FF6B6B/FFFFFF?text=M&font=roboto"
          isSuperhost={true}
          reviews={62}
          rating={4.82}
          hostingYears={2}
          coHosts={["Heba"]}
          responseRate={100}
          responseTime="an hour"
          education="Egypt"
          work="Manager"
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
