import { useNavigate } from 'react-router-dom'
import { Eye, ArrowRight } from 'lucide-react'
import ResultCard from '../components/ResultCard'

const ActivityPage = () => {
  const navigate = useNavigate()

  // 模拟Plog结果数据
  const plogResults = [
    {
      id: 1,
      title: '娃记 · 下午散步',
      timeRange: '15:00-15:30',
      photoCount: 4,
      comment: '刚才有人路过，还打了个哈欠…',
      coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      title: '娃记 · 晚间客厅',
      timeRange: '18:04-18:34',
      photoCount: 6,
      comment: '灯光有点昏，我努力睁眼…',
      coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop'
    },
    {
      id: 3,
      title: '娃记 · 晨间阳台',
      timeRange: '08:15-08:45',
      photoCount: 3,
      comment: '阳光真好，我看到了小鸟在唱歌～',
      coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop'
    }
  ]

  const handleResultClick = (resultId: number) => {
    navigate(`/result/${resultId}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto pt-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          活动中心
        </h1>
        
        {/* 娃的视角入口卡片 */}
        <div 
          className="card baby-gradient cursor-pointer transform hover:scale-105 transition-transform duration-200"
          onClick={() => navigate('/baby-perspective')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-baby-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">娃的视角</h3>
                <p className="text-sm text-gray-600">👀 让娃来记录今天的精彩</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Plog结果展示 */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">最近的记录</h2>
          <div className="space-y-4">
            {plogResults.map((result) => (
              <ResultCard
                key={result.id}
                title={result.title}
                timeRange={result.timeRange}
                photoCount={result.photoCount}
                comment={result.comment}
                coverImage={result.coverImage}
                onClick={() => handleResultClick(result.id)}
              />
            ))}
          </div>
        </div>

        {/* 其他活动卡片占位 */}
        <div className="mt-8 space-y-4">
          <div className="card opacity-50">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-gray-300 rounded"></div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-400">更多活动</h3>
                <p className="text-sm text-gray-400">敬请期待...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActivityPage 