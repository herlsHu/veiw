import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Camera, StopCircle, Sparkles } from 'lucide-react'

interface LocationState {
  duration: number
  instruction: string
  preset?: string
  mode: string
}

const RecordingPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LocationState

  const [elapsedTime, setElapsedTime] = useState(0)
  const [isRecording, setIsRecording] = useState(true)
  const [photos, setPhotos] = useState<string[]>([])
  const [progress, setProgress] = useState(0)

  const totalDuration = state?.duration || 30
  const startTime = new Date().toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })

  useEffect(() => {
    if (!isRecording) return

    const interval = setInterval(() => {
      setElapsedTime(prev => {
        const newTime = prev + 1
        const newProgress = Math.min((newTime / (totalDuration * 60)) * 100, 100)
        setProgress(newProgress)
        
        // 模拟拍照
        if (newTime % 10 === 0) {
          setPhotos(prev => [...prev, `photo-${Date.now()}.jpg`])
        }
        
        return newTime
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRecording, totalDuration])

  useEffect(() => {
    if (progress >= 100) {
      handleFinishRecording()
    }
  }, [progress])

  const handleFinishRecording = () => {
    setIsRecording(false)
    // 模拟生成进度
    setTimeout(() => {
      navigate('/result/1', { 
        state: { 
          photos: photos.length,
          duration: totalDuration,
          startTime,
          instruction: state?.instruction || ''
        } 
      })
    }, 2000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const endTime = new Date(Date.now() + (totalDuration * 60 - elapsedTime) * 1000)
    .toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })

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
            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-900">观察中</h1>
              <p className="text-sm text-gray-500">
                {startTime}-{endTime} ({totalDuration}分)
              </p>
            </div>
            <div className="w-10"></div>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-md mx-auto p-4">
        <div className="space-y-6">
          {/* 实时缩略图 */}
          <div className="card">
            <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center relative overflow-hidden">
              {photos.length > 0 ? (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Camera className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">已拍摄 {photos.length} 张照片</p>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500">
                  <Camera className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm">等待拍摄...</p>
                </div>
              )}
            </div>
          </div>

          {/* 进度环 */}
          <div className="card">
            <div className="text-center space-y-4">
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {Math.round(progress)}%
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatTime(elapsedTime)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  ✨ 保持娃包朝外，效果更佳哦
                </p>
                {state?.preset && (
                  <div className="mb-2">
                    <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium">
                      <span>🎯</span>
                      <span>{state.preset === 'travel' ? '旅途日记' : 
                             state.preset === 'sleep' ? '安睡守护' : 
                             state.preset === 'focus' ? '专注时间' : '特殊场景'}</span>
                    </div>
                  </div>
                )}
                {state?.instruction && (
                  <p className="text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                    "{state.instruction}"
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="space-y-3">
            <button
              onClick={handleFinishRecording}
              disabled={!isRecording}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <StopCircle className="w-5 h-5 mr-2" />
              结束并生成
            </button>
            
            {isRecording && (
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>正在记录中...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecordingPage 