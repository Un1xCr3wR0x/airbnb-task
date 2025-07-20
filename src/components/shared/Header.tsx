import { Search, Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { AirbnbLogo } from "./AirbnbLogo";

export const Header = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchClick = () => {
    setIsSearchExpanded(true);
  };

  const handleCloseSearch = () => {
    setIsSearchExpanded(false);
    setSearchQuery("");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
  };

  return (
    <header className="border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto gap-4">
        <AirbnbLogo />

        <div className={`flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all duration-300 ${
          isSearchExpanded ? 'w-full sm:w-80 md:w-96' : 'w-auto'
        }`}>
                      {!isSearchExpanded ? (
              <>
                <button className="hidden sm:block px-4 py-1 text-sm font-medium">Anywhere</button>
                <div className="hidden sm:block w-px h-6 bg-gray-300 mx-2"></div>
                <button className="hidden md:block px-4 py-1 text-sm font-medium">Any week</button>
                <div className="hidden md:block w-px h-6 bg-gray-300 mx-2"></div>
                <button className="px-4 py-1 text-sm font-medium">
                  Add guests
                </button>
                <button 
                  onClick={handleSearchClick}
                  className="ml-2 bg-[#FF5A5F] rounded-full p-2 hover:bg-[#E04A4F] transition-colors"
                >
                  <Search className="w-4 h-4 text-white" />
                </button>
              </>
            ) : (
            <form onSubmit={handleSearchSubmit} className="flex items-center w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where to?"
                className="flex-1 px-4 py-1 text-sm outline-none bg-transparent"
                autoFocus
              />
              <button 
                type="submit"
                className="ml-2 bg-[#FF5A5F] rounded-full p-2 hover:bg-[#E04A4F] transition-colors"
              >
                <Search className="w-4 h-4 text-white" />
              </button>
              <button 
                type="button"
                onClick={handleCloseSearch}
                className="ml-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button className="hidden sm:block text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-full">
            Become a host
          </button>
          <div className="w-8 h-8 bg-gray-300 rounded-full text-center items-center justify-center flex">
            <Globe className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-center border border-gray-300 rounded-full p-1 w-8 h-8">
            <Menu className="text-black" />
          </div>
        </div>
      </div>
    </header>
  );
};
