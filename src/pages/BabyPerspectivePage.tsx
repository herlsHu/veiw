import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Clock, Play, ArrowLeft } from 'lucide-react'
import TaskSettingModal from '../components/TaskSettingModal'

type TabType = 'idle' | 'snap'

const BabyPerspectivePage = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('idle')
  const [showTaskModal, setShowTaskModal] = useState(false)

  const handleStartRecording = (duration: number, instruction: string, preset?: string) => {
    setShowTaskModal(false)
    navigate('/recording', { 
      state: { 
        duration, 
        instruction,
        preset,
        mode: 'idle'
      } 
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">娃的视角</h1>
          </div>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-4">
          <div className="flex space-x-8">
            <button
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                activeTab === 'idle'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('idle')}
            >
              放置观察
            </button>
            <button
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                activeTab === 'snap'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('snap')}
            >
              即时拍摄
            </button>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-md mx-auto p-4">
        {activeTab === 'idle' ? (
          <div className="space-y-6">
            {/* 放置观察说明 */}
            <div className="card baby-gradient">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-12 h-12 text-baby-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    放置观察
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    让娃静静观察，生成图文日记…
                  </p>
                </div>
                <button
                  className="btn-primary w-full"
                  onClick={() => setShowTaskModal(true)}
                >
                  <Play className="w-5 h-5 mr-2" />
                  开始记录
                </button>
              </div>
            </div>

            {/* 使用提示 */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">💡</span>
                </div>
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">使用提示</p>
                  <p>将娃包放置在合适位置，保持摄像头朝外，效果更佳</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* 即时拍摄说明 */}
            <div className="card baby-gradient">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mx-auto">
                  <Camera className="w-12 h-12 text-baby-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    即时拍摄
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    快速拍摄，娃来趣评
                  </p>
                </div>
                <button
                  className="btn-primary w-full"
                  onClick={() => navigate('/snap')}
                >
                  <Camera className="w-5 h-5 mr-2" />
                  开始拍摄
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 任务设置弹窗 */}
      {showTaskModal && (
        <TaskSettingModal
          onClose={() => setShowTaskModal(false)}
          onConfirm={handleStartRecording}
        />
      )}
    </div>
  )
}

export default BabyPerspectivePage 