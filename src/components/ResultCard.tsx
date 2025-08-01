import { Camera, MessageCircle, ArrowRight } from 'lucide-react'

interface ResultCardProps {
  title: string
  timeRange: string
  photoCount: number
  comment: string
  coverImage: string
  onClick: () => void
}

const ResultCard = ({ title, timeRange, photoCount, comment, coverImage, onClick }: ResultCardProps) => {
  return (
    <div 
      className="card cursor-pointer hover:shadow-xl transition-shadow duration-200"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        {/* 封面图 */}
        <div className="relative flex-shrink-0">
          <div 
            className="w-20 h-20 rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${coverImage})` }}
          />
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
            <Camera className="w-4 h-4 text-gray-600" />
          </div>
        </div>

        {/* 内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500 mb-2">{timeRange}</p>
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xs text-gray-500">📸 共 {photoCount} 张</span>
          </div>
          <p className="text-sm text-gray-700 line-clamp-2">
            💬 "{comment}"
          </p>
        </div>
      </div>
    </div>
  )
}

export default ResultCard 