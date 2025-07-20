import { Globe } from "lucide-react"

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-8 sm:mt-16 py-4 sm:py-8 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 text-xs sm:text-sm text-gray-600">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span>© 2025 Airbnb, Inc.</span>
            <span className="hidden sm:inline">·</span>
            <button className="hover:underline">Terms</button>
            <span className="hidden sm:inline">·</span>
            <button className="hover:underline">Sitemap</button>
            <span className="hidden sm:inline">·</span>
            <button className="hover:underline">Privacy</button>
            <span className="hidden sm:inline">·</span>
            <button className="hover:underline">Your Privacy Choices</button>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <button className="flex items-center gap-1 sm:gap-2 hover:underline">
              <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">English (US)</span>
              <span className="sm:hidden">EN</span>
            </button>
            <span>EGP</span>
            <div className="flex gap-2">
              <button className="hover:underline text-xs sm:text-sm">Support & resources</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 