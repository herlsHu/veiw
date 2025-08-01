import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Share2, Heart, MessageCircle, Download } from 'lucide-react'

const DualViewResultPage = () => {
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(42)
  const [layout, setLayout] = useState<'horizontal' | 'vertical'>('horizontal')

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">双视角拼图</h1>
            <div className="flex space-x-2">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        <div className="space-y-6">
          <div className="card">
            <div className="space-y-4">
              <div className="flex justify-center space-x-2">
                <button
                  onClick={() => setLayout('horizontal')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    layout === 'horizontal'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  左右布局
                </button>
                <button
                  onClick={() => setLayout('vertical')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    layout === 'vertical'
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  上下布局
                </button>
              </div>

              <div className={`rounded-2xl overflow-hidden shadow-lg ${
                layout === 'horizontal' ? 'flex' : 'space-y-2'
              }`}>
                <div className={`relative ${
                  layout === 'horizontal' ? 'flex-1' : 'w-full'
                }`}>
                  <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">👶</span>
                      </div>
                      <p className="text-sm font-medium">娃拍用户</p>
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                    娃拍
                  </div>
                </div>

                <div className={`relative ${
                  layout === 'horizontal' ? 'flex-1' : 'w-full'
                }`}>
                  <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">📱</span>
                      </div>
                      <p className="text-sm font-medium">用户拍娃</p>
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                    用户拍
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-baby-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">👶</span>
              </div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium mb-1">娃：</p>
                <p className="text-gray-700">
                  原来我是这个角度呀！从你的视角看我，感觉好神奇呢～
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 ${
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
            </div>

            <button className="w-full btn-primary">
              <Share2 className="w-5 h-5 mr-2" />
              立即分享
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DualViewResultPage 