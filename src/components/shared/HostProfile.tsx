import { CheckCircle, User, Building, Heart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface HostProfileProps {
  name: string;
  avatarSrc?: string;
  isSuperhost: boolean;
  reviews: number;
  rating: number;
  hostingYears: number;
  coHosts: string[];
  responseRate: number;
  responseTime: string;
  education: string;
  work: string;
}

export const HostProfile = ({
  name,
  avatarSrc,
  isSuperhost,
  reviews,
  rating,
  hostingYears,
  coHosts,
  responseRate,
  responseTime,
  education,
  work,
}: HostProfileProps) => {
  return (
    <div>
      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-6">Meet your host</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
        <div>
          {/* Left - Host Profile and Stats */}
          <div className="">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-3 sm:p-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 items-center sm:items-start">
              <div className="text-center">
                <div className="relative mb-2 sm:mb-4">
                  <Avatar className="w-16 h-16 sm:w-24 sm:h-24">
                    <AvatarImage src={avatarSrc} />
                    <AvatarFallback className="text-base sm:text-xl">{name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {isSuperhost && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-6 sm:h-6 bg-[#FF5A5F] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-2 h-2 sm:w-4 sm:h-4 text-white" />
                    </div>
                  )}
                </div>
                <h4 className="text-lg sm:text-2xl font-semibold mb-1">{name}</h4>
                <p className="text-xs sm:text-sm text-gray-600">
                  {isSuperhost ? "Superhost" : "Host"}
                </p>
              </div>

              <div className="flex sm:flex-col gap-3 sm:gap-4 text-center">
                <div>
                  <div className="text-sm sm:text-lg font-semibold">{reviews}</div>
                  <div className="text-xs text-gray-600">Reviews</div>
                </div>
                <div>
                  <div className="text-sm sm:text-lg font-semibold">{rating}★</div>
                  <div className="text-xs text-gray-600">Rating</div>
                </div>
                <div>
                  <div className="text-sm sm:text-lg font-semibold">{hostingYears}</div>
                  <div className="text-xs text-gray-600">
                    {hostingYears === 1 ? "Year" : "Years"} hosting
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Details moved here */}
            <div className="mt-3 sm:mt-6 pt-3 sm:pt-6 border-t border-gray-200 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <User className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm">
                  Where I went to school: {education}
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Building className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm">My work: {work}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Host Details */}
        <div className="lg:col-span-2 space-y-3 sm:space-y-6">
          <div>
            <h5 className="text-base sm:text-lg font-semibold mb-2">
              {name} is a {isSuperhost ? "Superhost" : "Host"}
            </h5>
            <p className="text-xs sm:text-sm text-gray-600">
              {isSuperhost
                ? "Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests."
                : "Hosts are committed to providing great stays for guests."}
            </p>
          </div>

          {coHosts.length > 0 && (
            <div>
              <h5 className="text-base sm:text-lg font-semibold mb-3">Co-hosts</h5>
              {coHosts.map((coHost, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                    <AvatarFallback className="text-xs sm:text-sm">{coHost.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs sm:text-sm font-medium">{coHost}</span>
                </div>
              ))}
            </div>
          )}

          <div>
            <h5 className="text-base sm:text-lg font-semibold mb-3">Host details</h5>
            <div className="space-y-2 text-xs sm:text-sm">
              <p>Response rate: {responseRate}%</p>
              <p>Responds within {responseTime}</p>
            </div>
          </div>

          <Button
            variant="outline"
            className="border-black text-black hover:bg-gray-50 px-4 sm:px-6 py-2 rounded-lg font-medium bg-transparent text-sm sm:text-base"
          >
            Message host
          </Button>

          {/* Payment Protection Notice */}
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#FF5A5F] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-800">
                  <strong>To help protect your payment, always use Airbnb</strong> to send money and communicate
                  with hosts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
