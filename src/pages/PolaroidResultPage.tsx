import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Share2, Heart, MessageCircle, Download, Edit3 } from 'lucide-react'

const PolaroidResultPage = () => {
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(35)
  const [comment, setComment] = useState('哇！这是什么惊喜呢？拍立得的效果真神奇～')

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const handleShare = () => {
    console.log('分享拍立得结果')
  }

  const handleDownload = () => {
    console.log('下载拍立得结果')
  }

  const handleEdit = () => {
    console.log('编辑评论')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">拍立得结果</h1>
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

      {/* 主要内容 */}
      <div className="max-w-md mx-auto p-4">
        <div className="space-y-6">
          {/* 拍立得照片 */}
          <div className="flex justify-center">
            <div className="relative">
              {/* 拍立得边框 */}
              <div className="bg-white p-4 rounded-lg shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div 
                  className="w-64 h-64 bg-cover bg-center rounded-sm"
                  style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop)' }}
                />
                {/* 拍立得底部空白区域 */}
                <div className="h-16 bg-white flex items-center justify-center">
                  <p className="text-gray-600 text-sm font-medium">娃的拍立得</p>
                </div>
              </div>
              
              {/* 娃的评论 */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl p-4 shadow-lg border border-gray-200 max-w-64">
                <div className="flex items-start space-x-2">
                  <div className="w-6 h-6 bg-baby-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs">👶</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 text-sm font-medium">娃：</p>
                    <p className="text-gray-700 text-sm mt-1">{comment}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="space-y-4">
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
                  <span className="text-sm font-medium">改写评论</span>
                </button>
              </div>
              <button
                onClick={handleEdit}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
              >
                编辑
              </button>
            </div>

            <button
              onClick={handleShare}
              className="w-full btn-primary"
            >
              <Share2 className="w-5 h-5 mr-2" />
              立即分享
            </button>
          </div>

          {/* 使用提示 */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">💡</span>
              </div>
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">拍立得小贴士</p>
                <p>• 分享海报带拍立得白边效果</p>
                <p>• 可添加随机胶片滤镜</p>
                <p>• 显影时间可在设置中自定义</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PolaroidResultPage 