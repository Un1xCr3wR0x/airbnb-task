import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface HostInfoProps {
  name: string
  avatarSrc?: string
  isSuperhost: boolean
  hostingYears: number
}

export const HostInfo = ({ name, avatarSrc, isSuperhost, hostingYears }: HostInfoProps) => {
  return (
    <div className="flex items-center gap-4 mb-8">
      <Avatar className="w-12 h-12">
        <AvatarImage src={avatarSrc} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-medium">Hosted by {name}</p>
        <p className="text-sm text-gray-600">
          {isSuperhost ? "Superhost" : "Host"} · {hostingYears} {hostingYears === 1 ? "year" : "years"} hosting
        </p>
      </div>
    </div>
  )
} 