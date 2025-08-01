import { useState } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, Share2, Download, Heart, MessageCircle, Edit3 } from 'lucide-react'

interface LocationState {
  photos: number
  duration: number
  startTime: string
  instruction: string
}

const ResultDetailPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()
  const state = location.state as LocationState

  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(42)

  // 模拟Plog长卷数据
  const plogEntries = [
    {
      id: 1,
      photo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=600&fit=crop',
      comment: '灯光有点昏，我努力睁眼…',
      timestamp: '18:04'
    },
    {
      id: 2,
      photo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=600&fit=crop',
      comment: '刚才有人路过，还打了个哈欠…',
      timestamp: '18:12'
    },
    {
      id: 3,
      photo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=600&fit=crop',
      comment: '这个角度看起来还不错呢！',
      timestamp: '18:20'
    },
    {
      id: 4,
      photo: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=600&fit=crop',
      comment: '时间过得真快，记录结束啦～',
      timestamp: '18:34'
    }
  ]

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const handleShare = () => {
    // 实现分享功能
    console.log('分享功能')
  }

  const handleDownload = () => {
    // 实现下载功能
    console.log('下载功能')
  }

  const handleEdit = () => {
    // 实现编辑功能
    console.log('编辑功能')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-900">娃记 · 下午散步</h1>
              <p className="text-sm text-gray-500">
                {state?.startTime || '15:00'}-{state?.startTime ? 
                  new Date(Date.now() + (state.duration * 60 * 1000)).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) : 
                  '15:30'
                }
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleDownload}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Plog长卷内容 */}
      <div className="max-w-md mx-auto">
        <div className="space-y-6 p-4">
          {plogEntries.map((entry, index) => (
            <div key={entry.id} className="space-y-4">
              {/* 照片 */}
              <div className="relative">
                <div 
                  className="w-full aspect-[4/5] bg-cover bg-center rounded-2xl shadow-lg"
                  style={{ backgroundImage: `url(${entry.photo})` }}
                />
                {/* 时间戳 */}
                <div className="absolute top-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg">
                  {entry.timestamp}
                </div>
              </div>

              {/* 娃的评论 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-baby-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">👶</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">娃：</p>
                    <p className="text-gray-700 mt-1 leading-relaxed">{entry.comment}</p>
                  </div>
                </div>
              </div>

              {/* 分隔线 */}
              {index < plogEntries.length - 1 && (
                <div className="flex justify-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-gray-200 to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 底部操作栏 */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  isLiked ? 'text-red-500' : 'text-gray-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{likeCount}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">改写吐槽</span>
              </button>
            </div>
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
            >
              编辑
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultDetailPage 